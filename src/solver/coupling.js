// Optional, explicit opt-in. This is an experiment in projected load
// sensitivity. The nominal G3 basis has not been retrained for moving loads.
function validate(result, frame) {
  if (result?.mode !== 'vector') throw new Error('反馈实验要求使用完整三分量热弹位移。')
  const {weights, mirrors, closure, launched, admitted, stopped, blankLost, throughput} = result
  if (![admitted, stopped, blankLost, launched].every(v=>Number.isInteger(v) && v >= 0) ||
      !launched || admitted + stopped + blankLost !== launched ||
      !Number.isFinite(throughput) || throughput < 0 || !Number.isFinite(closure) || Math.abs(closure)>1e-10 ||
      !Array.isArray(weights) || weights.length !== 6 || !Array.isArray(mirrors) || mirrors.length !== 6) {
    throw new Error('反馈光束计数、能量账或镜片数不匹配。')
  }
  let total = throughput
  for (let i=0; i<6; i++) {
    const m = mirrors[i], active = frame.mirrors[i]
    const row = weights[i]
    if (m.id !== active.id || row?.length !== active.grid[0]*active.grid[1]) {
      throw new Error('载荷与热模型的镜片顺序或网格不匹配。')
    }
    let absorbed = 0
    for (let k=0; k<row.length; k++) {
      if (!Number.isFinite(row[k]) || row[k] < 0) throw new Error('光迹产生了无效的吸收权重。')
      absorbed += row[k]
    }
    if (![m.absorption_fraction,m.parasitic_fraction,m.stop_loss_fraction,m.blank_loss_fraction]
        .every(v => Number.isFinite(v) && v >= 0) ||
        Math.abs(absorbed-m.absorption_fraction) > 1e-10) {
      throw new Error('光迹面元分配与吸收功率不一致。')
    }
    total += absorbed + m.parasitic_fraction + m.stop_loss_fraction + m.blank_loss_fraction
  }
  if (Math.abs(total-1)>1e-10) throw new Error('未通过六镜功率守恒检查。')
  // Optical callbacks may recycle their output buffers. Freeze each iterate
  // before the next trace so the residual compares distinct load distributions.
  return {...result,weights:weights.map(row=>Float64Array.from(row))}
}

function residual(a,b) {
  let worst = 0
  for (let i=0; i<6; i++) {
    let diff = 0, first = 0, second = 0
    const p = a.weights[i], q = b.weights[i]
    for (let j=0; j<p.length; j++) {
      diff += Math.abs(p[j]-q[j])
      first += p[j]
      second += q[j]
    }
    worst = Math.max(worst, diff / Math.max(first,second,1e-30))
  }
  return worst
}

export function makeCoupling(readMechanical,stepWithFootprints) {
  return function coupledStep(state, changes = {}, options = {}) {
    const {dt=1.5, thermalFootprints, maxIterations=6, tolerance=1e-10} = options
    if (!Number.isFinite(dt) || dt<=0 || dt>1.5) throw new RangeError('反馈单步必须在 0 到 1.5 s 之间。')
    if (typeof thermalFootprints !== 'function') throw new TypeError('需要正向传播的光斑计算函数。')
    if (!Number.isInteger(maxIterations) || maxIterations<1 || maxIterations>32 ||
        !Number.isFinite(tolerance) || tolerance<=0 || tolerance>=1) {
      throw new RangeError('请检查迭代次数与相对误差限值。')
    }
    const trace = data => {
      const frame = readMechanical(data,{displacementsOnly:true})
      return validate(thermalFootprints(frame),frame)
    }
    const history = []
    let input = trace(state)
    for (let i=1; i<=maxIterations; i++) {
      // Re-solve the same interval. Never apply an actuator multiple times
      // or accumulate several physical time steps during one Picard solve.
      const trial = stepWithFootprints(state,changes,dt,input.weights)
      const output = trace(trial)
      const error = residual(input,output)
      const stable = input.admitted === output.admitted && input.stopped === output.stopped &&
        input.blankLost === output.blankLost && input.launched === output.launched
      history.push({iteration:i,residual:error,stable,closure:output.closure,
        admitted:output.admitted,stopped:output.stopped,blankLost:output.blankLost})
      if (stable && error<=tolerance) {
        // Report the actual load used for the accepted solve separately
        // from the newly traced weight map at its converged endpoint.
        return {state:trial,converged:true,iterations:i,residual:error,tolerance,history,
          appliedWeights:input.weights,footprints:output}
      }
      input = output
    }
    // Conservative rollback. The last optical trial is only diagnostic.
    return {state,converged:false,iterations:maxIterations,residual:history[history.length-1].residual,
      tolerance,history,appliedWeights:null,footprints:null}
  }
}
