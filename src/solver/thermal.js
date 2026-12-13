// G3 heat and quasi-static thermoelasticity. All work arrays are private to
// each advancement. States can branch without altering past observations.
import { diagnosticsFor } from './probes.js'
import { makeCheckpoints } from './checkpoints.js'
import { resolveEUV } from './flux.js'

export const defaults = Object.freeze({
  power: 6, flow: .010, angle: 0, tin: 0, ir: Object.freeze([.09, .09, .09, .09])
})
export const limits = Object.freeze({
  power: Object.freeze([0, 30]), flow: Object.freeze([.007, .013]),
  angle: Object.freeze([-.09, .09]), tin: Object.freeze([-1.25, 1.25]),
  ir: Object.freeze([0, .65])
})

const SECONDARY = Object.freeze({ ir2: defaults.ir, tin2: 0 })
const AXES = ['power', 'flow', 'angle', 'tin', 'ir', 'ir2', 'tin2']
const projection = (x, lower, upper) => Math.max(lower, Math.min(upper, x))

function scalar(value, key) {
  const [lo, hi] = limits[key]
  if (!Number.isFinite(value) || value < lo - 1e-14 || value > hi + 1e-14) {
    throw new RangeError(key + ' 应在 ' + lo + ' 到 ' + hi + ' 之间。')
  }
  return projection(value, lo, hi)
}

export function controls(base, partial) {
  if (!partial || typeof partial !== 'object' || Array.isArray(partial) || ArrayBuffer.isView(partial)) {
    throw new TypeError('请输入有效的控制量。')
  }
  const result = { ...base }
  for (const [key, value] of Object.entries(partial)) {
    if (!AXES.includes(key)) throw new RangeError('未知控制量 ' + key)
    if (key === 'ir' || key === 'ir2') {
      if (!(Array.isArray(value) || ArrayBuffer.isView(value)) || value.length !== 4) {
        throw new RangeError('请给出四区红外吸收功率。')
      }
      result[key] = Object.freeze(Array.from(value, v => scalar(v, 'ir')))
    } else result[key] = scalar(value, key === 'tin2' ? 'tin' : key)
  }
  return Object.freeze(result)
}

function actuator(previous, goal, dt) {
  const irStep = -Math.expm1(-dt/10), inletStep = -Math.expm1(-dt/35)
  const next = { ...goal }
  next.angle = projection(goal.angle, previous.angle - .03*dt, previous.angle + .03*dt)
  for (const [heaters, inlet] of [['ir', 'tin'], ['ir2', 'tin2']]) {
    if (goal[heaters]) {
      const old = previous[heaters] || SECONDARY[heaters]
      next[heaters] = Object.freeze(goal[heaters].map((v, i) =>
        old[i] + projection((v-old[i]) * irStep, -.003*dt, .003*dt)))
    }
    if (inlet in goal) {
      const old = previous[inlet] ?? 0
      next[inlet] = old + projection((goal[inlet]-old) * inletStep, -.006*dt, .006*dt)
    }
  }
  return Object.freeze(next)
}

// Cholesky factor of the continuous steady operator or of the implicit Euler
// operator. Changing fluid flow alters both thermal conductance and inlet flux.
function factor(m, dt, delta) {
  const { K, fluid, r } = m
  const key = dt + '/' + delta
  let matrix = m.factors.get(key)
  if (matrix) return matrix
  matrix = new Float64Array(r*r)
  for (let i = 0; i < r; i++) {
    const row = i*r
    for (let j = 0; j <= i; j++) {
      let v = K[row+j] + delta*fluid[i]*fluid[j]
      if (dt) v = dt*v + (i === j ? 1 : 0)
      const ref = j*r
      for (let k = 0; k < j; k++) v -= matrix[row+k]*matrix[ref+k]
      if (i === j && !(v > 0)) throw new RangeError('热模型矩阵非正定。')
      matrix[row+j] = i === j ? Math.sqrt(v) : v/matrix[ref+j]
    }
  }
  if (m.factors.size >= 12) m.factors.delete(m.factors.keys().next().value)
  m.factors.set(key, matrix)
  return matrix
}

function solve(m, old, drive, actual, dt, cp, deltaLoad) {
  const { r, B, fluid } = m
  const delta = m.id === 'M1' ? (actual.flow - m.flow) * cp : 0
  const lower = factor(m, dt, delta)
  const z = new Float64Array(r)
  for (let i = 0; i < r; i++) {
    let v = (B[i*6] + (deltaLoad ? deltaLoad[i] : 0)) * actual.power
    if (drive) {
      for (let j = 0; j < 5; j++) v += B[i*6+j+1]*drive[j]
      v += delta*fluid[i]*drive[4]
    }
    if (old) v = old[i] + dt*v
    for (let j = 0; j < i; j++) v -= lower[i*r+j]*z[j]
    z[i] = v/lower[i*r+i]
  }
  for (let i = r-1; i >= 0; i--) {
    let v = z[i]
    for (let j = i+1; j < r; j++) v -= lower[j*r+i]*z[j]
    z[i] = v/lower[i*r+i]
  }
  return z
}

function drives(actual, biases) {
  return [[...actual.ir, actual.tin],
    [...(actual.ir2 ?? biases[1].slice(0, 4)), actual.tin2 ?? biases[1][4]]]
}

function multiply(matrix, vector, rows) {
  const out = new Float64Array(rows)
  let at = 0
  for (let i = 0; i < rows; i++) {
    let s = 0
    for (let k = 0; k < vector.length; k++) s += matrix[at++] * vector[k]
    out[i] = s
  }
  return out
}

function surfaceDisplacement(m, z) {
  const products = new Float64Array(m.terms)
  products.set(z)
  let k = m.r
  for (let i = 0; i < m.r; i++) {
    for (let j = i; j < m.r; j++) products[k++] = z[i]*z[j]
  }
  return multiply(m.U, products, m.front * 3)
}

function observe(m, z, u, actual, drive, absorption, cp, detail) {
  const temperature = multiply(m.V, z, m.n+1)
  const normal = new Float64Array(m.front)
  let hi = -Infinity, lo = Infinity, peak = -Infinity
  for (let k = 0; k < m.front; k++) {
    const i = 3*k
    const v = u[i]*m.normals[i] + u[i+1]*m.normals[i+1] + u[i+2]*m.normals[i+2]
    normal[k] = v
    if (v > hi) hi = v
    if (v < lo) lo = v
    if (temperature[k] > peak) peak = temperature[k]
  }
  const top = peak
  for (let k = m.front; k < m.n; k++) if (temperature[k] > peak) peak = temperature[k]
  const fluid = temperature[m.n], flow = m.id === 'M1' ? actual.flow : m.flow
  const inlet = drive ? drive[4] : 0
  const result = {
    id: m.id, grid: m.grid.slice(), peak_dT_K: peak, surface_peak_dT_K: top,
    fluid_dT_K: fluid, flow_kg_s: flow, inlet_dT_K: inlet,
    liquid_removal_W: flow * cp * (fluid-inlet), absorbed_W: actual.power * absorption,
    normal_pv_nm: hi-lo, normal_peak_nm: Math.max(Math.abs(lo), Math.abs(hi)),
    activeControls: drive || [0, 0, 0, 0, 0]
  }
  if (detail) {
    result.dT_K = temperature.slice(0, m.front)
    result.normal_nm = normal
    result.xyz_displacement_nm = u
  }
  return result
}

// This projection is only appropriate for an independently calculated
// *absorbed* front-surface load accounting for source weights and vignetting.
// Both baseline and updated arrays are W at the node per W entering M1.
function projectFootprints(surfaces, weights) {
  if (!Array.isArray(weights) || weights.length !== 6) {
    throw new RangeError('需要六面镜的吸收功率分布。')
  }
  const absorption = new Array(6), applied = new Array(6)
  const delta = surfaces.map((m, i) => {
    const load = weights[i]
    if (!load || load.length !== m.front) throw new RangeError(m.id + ' 的热载荷节点数不匹配。')
    // Snapshot precisely the entries used in the thermal RHS. Callers may
    // reuse a ray-tracer buffer, mutate the returned map, or transfer it.
    const row = applied[i] = new Float64Array(m.front)
    const f = new Float64Array(m.r)
    let sum = 0
    for (let n = 0; n < m.front; n++) {
      const value = load[n]
      if (!Number.isFinite(value) || value < 0) throw new RangeError('吸收热载荷应为非负有限数。')
      row[n] = value
      sum += value
      const diff = value - m.unit[n]
      for (let k = 0; k < m.r; k++) f[k] += diff*m.V[n*m.r+k]
    }
    absorption[i] = sum
    return f
  })
  if (absorption.reduce((a,b) => a+b, 0) > 1 + 1e-10) {
    throw new RangeError('六镜吸收功率超过 M1 镜前入射功率。')
  }
  return { delta, absorption, applied }
}

function checkDuration(dt) {
  if (!Number.isFinite(dt) || dt <= 0 || dt > 86400) {
    throw new RangeError('单次推进时长应为正数且不超过 86400 s。')
  }
}

export function thermal({ info, block }) {
  const surfaces = info.surfaces.map(meta => {
    const { id, r, n, grid } = meta
    const front = grid[0]*grid[1]
    const terms = r + r*(r+1)/2
    const V = block(id+'.V', (n+1)*r)
    return { ...meta, front, terms, V, fluid: V.subarray(n*r), factors: new Map(),
      K: block(id+'.K', r*r), B: block(id+'.B', r*6), U: block(id+'.U', 3*front*terms),
      normals: block(id+'.normals', 3*front), xyz: block(id+'.xyz', 3*front),
      unit: block(id+'.unit', front) }
  })
  const baseWeights = surfaces.map(m => m.absorption)
  const states = new WeakMap()

  function get(state) {
    const data = states.get(state)
    if (!data) throw new TypeError('请使用同一求解器创建的状态。')
    return data
  }

  function evolve(previous, target, duration, known, moving) {
    const old = previous ? get(previous) : null
    // A recorded actuator sample already describes one complete integration
    // step. Decimal timestamp subtraction can yield 1.5000000000000002 s.
    const steps = old && !known ? Math.ceil(duration/info.step) : 1
    const dt = duration/steps
    let z = old?.z, previousZ
    let actual = known ?? previous?.actual ?? target
    for (let k = 0; k < steps; k++) {
      if (old && !known) actual = actuator(actual, target, dt)
      const act = drives(actual, info.mirrorBias)
      previousZ = z
      z = surfaces.map((m, i) => solve(m, previousZ?.[i], act[i], actual, dt, info.cp, moving?.delta[i]))
    }
    const state = Object.freeze({ time_s: (previous?.time_s ?? 0)+duration, actual, target,
      experimental: !!(moving || previous?.experimental), fluxMode: moving ? 'applied' : 'nominal' })
    states.set(state, { z, previousZ, dt, absorption: moving?.absorption || baseWeights,
      applied: moving?.applied })
    return state
  }

  function initial(inputs = {}) {
    return evolve(null, controls(defaults, inputs), 0)
  }

  function step(state, changes = {}, dt = info.step) {
    checkDuration(dt)
    return evolve(state, controls(state.target, changes), dt)
  }

  function stepApplied(state, actual, dt = info.step, target = actual) {
    checkDuration(dt)
    if (dt > info.step + 1e-10) throw new RangeError('分段恢复时需要每个积分步的实际量，间隔最多为 1.5 s。')
    if (!actual || Object.keys(defaults).some(key=>!Object.prototype.hasOwnProperty.call(actual,key))) {
      throw new RangeError('恢复历史需要该步全部实际量，包括镜前功率、流量、入口温偏、转角和四区加热。')
    }
    return evolve(state, controls(state.target, target), dt, controls(state.actual, actual))
  }

  function stepWithFootprints(state, changes, dt, weights) {
    checkDuration(dt)
    return evolve(state, controls(state.target, changes), dt, null, projectFootprints(surfaces, weights))
  }

  function mechanical(state, detail = true, displacementsOnly = false) {
    const { z, absorption, applied } = get(state)
    const displacements = surfaces.map((m,i) => surfaceDisplacement(m,z[i]))
    const act = drives(state.actual, info.mirrorBias)
    const mirrors = displacementsOnly ?
      surfaces.map((m, i) => ({id:m.id, grid:m.grid.slice(), xyz_displacement_nm:displacements[i]})) :
      surfaces.map((m, i) => observe(m, z[i], displacements[i], state.actual, act[i], absorption[i], info.cp, detail))
    if (detail && !displacementsOnly) {
      for (let i=0; i<mirrors.length; i++) {
        const m = mirrors[i]
        const field = resolveEUV(m,i,state.actual.power,state.fluxMode,applied?.[i] ?? surfaces[i].unit)
        if (!field) throw new Error(m.id+' 的节点 EUV 热流与实际吸收源项不一致。')
        Object.assign(m,field)
      }
    }
    return { mirrors, displacements }
  }

  function geometry() {
    return surfaces.map(m => ({id: m.id, grid: m.grid.slice(), xyz_m: m.xyz.slice(), normals: m.normals.slice()}))
  }

  function diagnostics(state) {
    return diagnosticsFor(state, get(state), surfaces, drives(state.actual,info.mirrorBias), info)
  }

  return { initial, step, stepApplied, stepWithFootprints, mechanical, geometry, diagnostics,
    checkpoints:makeCheckpoints(get) }
}
