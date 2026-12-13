import { controls, limits } from './thermal.js'

const HORIZON = 15, EPS = 1e-9
const clamp = (x, lo, hi) => Math.max(lo,Math.min(hi,x))
const candidateNames = { hold:'保持', mechanical:'机械', thermal:'热控', joint:'联合' }
const objective = c => Number.isFinite(c.score) && c.fields.every(f => f.roots === 4)
  ? c.score : Infinity
const minimum = rows => rows.reduce((a,b) => objective(b) < objective(a) ? b : a)

function schedule(state, base, rows) {
  if (!Array.isArray(rows) || rows.length > 10000) throw new RangeError('未来排程最多 10000 行。')
  let last = null
  return rows.map(row => {
    if (!row || !Number.isFinite(row.time) || row.time < state.time_s ||
        (last !== null && row.time-last < 1e-6)) {
      throw new RangeError('排程需从当前物理时刻起严格递增，相邻时刻至少相隔 1 µs。')
    }
    const { time, ...changes } = row
    if (!Object.keys(changes).length) throw new RangeError('排程行没有控制量。')
    controls(base, changes) // Validate now, merge later with each trial's own target.
    last = time
    return {time, changes}
  })
}

function advance(step, state, target, rows) {
  const stop = state.time_s+HORIZON
  if (!rows.length || rows[0].time >= stop-EPS) return step(state,target,HORIZON)
  let cursor = state.time_s, index = 0
  while (cursor < stop-EPS) {
    const bound = Math.min(cursor+1.5,stop)
    while (cursor < bound-EPS) {
      while (index < rows.length && rows[index].time <= cursor+EPS) {
        target = controls(target,rows[index++].changes)
      }
      const end = Math.min(bound, rows[index]?.time ?? stop)
      state = step(state,target,end-cursor)
      cursor = end
    }
  }
  return state
}

function thermalOptions(target, actual) {
  const options = []
  for (const direction of [-1,1]) {
    const suffix = direction > 0 ? '+1' : '-1'
    const tin = clamp(actual.tin + direction*.2,...limits.tin)
    const ir = actual.ir.map(value => clamp(value + direction*.045,...limits.ir))
    options.push(['heat'+suffix,controls(target,{tin,ir})])
    const flow = clamp(target.flow + .001*direction,...limits.flow)
    if (Math.abs(flow-target.flow) > EPS) options.push(['flow'+suffix,controls(target,{flow})])
  }
  return options
}

// Frozen G3 single-axis prior. The fixed pose term and the six dot products
// reconstruct the normal equation, regularized once at model export.
export function makePredictor({info, block}, step, read, mechanical, measure) {
  const prior = info.surfaces.map(m => block(m.id+'.trim', 3*m.grid[0]*m.grid[1]))
  function alignment(surfaces) {
    let value = info.trim.fixed
    for (let j = 0; j < surfaces.length; j++) {
      const u = surfaces[j], w = prior[j]
      for (let k = 0; k < u.length; k++) value += w[k]*u[k]
    }
    const absolute = clamp(-value/info.trim.den,-.9,.9)*info.trim.scale
    return clamp(absolute-info.trim.bias,...limits.angle)
  }

  // Compare exactly the same thermal branch before and after a fast-axis
  // correction. The fixed-footprint model's M2 angle cannot affect its heat.
  function trialPair(state, target, rows, variant) {
    const projected = advance(step,state,target,rows)
    const { displacements } = mechanical(projected,false,true)
    const trim = controls(target,{angle:alignment(displacements)})
    const aligned = advance(step,state,trim,rows)
    const trial = (inputs,actual,name) => {
      const fields = measure(displacements, actual.angle, false)
      const score = fields.some(f => f.score === null) ? null : Math.max(...fields.map(f => f.score))
      return {variant:name, inputs, actual, fields, score, passed:score !== null && score <= 1}
    }
    return [trial(target,projected.actual,variant),trial(trim,aligned.actual,variant === 'hold' ? 'trim' : variant)]
  }

  return function predict(state, {target = state.target, rows = []} = {}) {
    const base = controls(state.target,target)
    const future = schedule(state,base,rows)
    const row = read(state,{detail:false})
    const [holdTrial,trimTrial] = trialPair(state,base,future,'hold')
    const thermal = [], joint = []
    for (const [variant,cmd] of thermalOptions(base,state.actual)) {
      const [t,j] = trialPair(state,cmd,future,variant)
      thermal.push(t)
      joint.push(j)
    }
    const groups = {hold:[holdTrial], mechanical:[trimTrial], thermal, joint}
    const candidates = Object.entries(groups).map(([id,trials]) =>
      ({id,label:candidateNames[id],...minimum(trials),trials}))
    const hold = candidates[0]
    const risk = [row.score,hold.score].some(v => !Number.isFinite(v) || v >= .90)
    let best = minimum(candidates)
    if (Number.isFinite(objective(best))) {
      best = candidates.find(c => c.passed === best.passed && objective(c) <= objective(best)+1e-6)
    }
    let reason
    if (!Number.isFinite(objective(best))) {
      best = hold
      reason = '各方案都缺少有效交点，保留当前目标。'
    } else if (hold.passed === best.passed && objective(hold)-objective(best) <= 1e-4) {
      best = hold
      reason = '本轮调整对预测评分的改善很小，保留当前目标。'
    } else if (!Number.isFinite(objective(hold))) {
      reason = best.label+'能恢复三视场的完整读数，预测 J 为 '+best.score.toFixed(4)+'。'
    } else {
      reason = best.label+'可将 15 s 后的预测 J 从 '+hold.score.toFixed(4)+' 降至 '+best.score.toFixed(4)+'。'
    }
    if (Number.isFinite(best.score) && !best.passed) reason += '预计仍超限。'
    return {time:state.time_s,horizon:HORIZON,best:best.id,reason,risk,candidates,
      applied:false,experimental:state.experimental, model:'fixed-footprint'}
  }
}
