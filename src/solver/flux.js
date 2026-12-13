// G3 front-surface EUV load. The Q1 mass-matrix row sums are reference
// surface areas in m². They remain fixed when the displayed shape is enlarged.
import nominal from '../../data/solver/footprints.json' with { type: 'json' }

const finite = Number.isFinite
const vector = (a,n) => (Array.isArray(a) || ArrayBuffer.isView(a)) && a.length === n
const close = (a,b) => Math.abs(a-b) <= 2e-12 * Math.max(1,Math.abs(a),Math.abs(b))

// Recover densities from the actual applied nodal powers, never from the
// last *subsequent* optical trace. The optional fifth argument is used only
// by the solver, which retains its own immutable snapshot of the W/W row.
// The returned arrays can be transferred or edited without touching a state.
export function resolveEUV(m, mi, power, mode, solvedWeights = null) {
  const p = nominal.mirrors[mi]
  if (!p || !m || m.id !== p.id || !vector(m.grid,2) ||
      m.grid[0] !== p.grid[0] || m.grid[1] !== p.grid[1] ||
      !finite(power) || power < 0 || !finite(m.absorbed_W) || m.absorbed_W < 0 ||
      (m.absorbed_W > power && !close(m.absorbed_W,power)) ||
      (mode !== 'nominal' && mode !== 'applied')) return null
  const n = p.grid[0]*p.grid[1]
  const watts = m.euv_node_W, density = m.euv_flux_W_m2
  if ((solvedWeights != null && !vector(solvedWeights,n)) ||
      (watts != null && !vector(watts,n)) ||
      (density != null && !vector(density,n)) ||
      (mode === 'applied' && solvedWeights == null && watts == null)) return null
  const euv_node_W = new Float64Array(n)
  const euv_flux_W_m2 = new Float64Array(n)
  let total = 0
  for (let j=0; j<n; j++) {
    const area = p.area_m2[j]
    const value = solvedWeights != null ? power*solvedWeights[j] :
      watts != null ? watts[j] : power*p.node_W_per_W[j]
    if (!finite(area) || area <= 0 || !finite(value) || value < 0 ||
        (power === 0 && value !== 0) ||
        (mode === 'nominal' && !close(value,power*p.node_W_per_W[j]))) return null
    const flux = value/area
    if (!finite(flux) || (density != null &&
        (!finite(density[j]) || density[j] < 0 || !close(flux,density[j])))) return null
    euv_node_W[j] = value
    euv_flux_W_m2[j] = flux
    total += value
  }
  if (!finite(total) || !close(total,m.absorbed_W)) return null
  return {euv_node_W,euv_flux_W_m2}
}

// The packaged E04 archive pre-dates fluxMode. A missing experimental
// heat load is unknown, not permission to substitute a nominal distribution.
export function fluxAt(f, mi, native) {
  if (!native || !f || f.scalars) return null
  const m = f.mirrors?.[mi]
  if (!m || (!Number.isInteger(f._index) && !m.euv_node_W &&
      !(m.dT_K?.length && m.normal_nm?.length))) return null
  let mode = f.fluxMode
  if (mode == null) {
    if (f.experimental || f.feedback || m.euv_node_W != null || m.euv_flux_W_m2 != null) return null
    mode = 'nominal'
  }
  return resolveEUV(m,mi,f.actual?.power,mode)?.euv_flux_W_m2 ?? null
}

// Keep one stable scale per mirror over its complete history. Compute the
// signed scale from two node fields, so a fixed-power spot shift is visible.
// A run's physical frames are immutable after creation. The packaged E04
// lazy thermal chunks do not alter power, geometry or the nominal footprints.
const scales = new WeakMap()
export function fluxSpan(run,mi,difference) {
  const frames = run.frames
  let range = scales.get(run)
  if (!range || range.frames !== frames || range.length !== frames.length ||
      range.first !== frames[0] || range.last !== frames.at(-1) || range.native !== run.native) {
    const absolute = new Float64Array(6), change = new Float64Array(6)
    if (run.native) for (let i=0; i<nominal.mirrors.length; i++) {
      const baseline = fluxAt(frames[0],i,true)
      for (const f of frames) {
        const q = f === frames[0] ? baseline : fluxAt(f,i,true)
        if (!q) continue
        for (let j=0; j<q.length; j++) {
          absolute[i] = Math.max(absolute[i],q[j])
          if (baseline) change[i] = Math.max(change[i],Math.abs(q[j]-baseline[j]))
        }
      }
    }
    range = {frames,length:frames.length,first:frames[0],last:frames.at(-1),native:run.native,
      absolute,change}
    scales.set(run,range)
  }
  const values = difference ? range.change : range.absolute
  const bound = (values[mi] ?? Math.max(...values)) || 1
  return [difference ? -bound : 0,bound]
}
