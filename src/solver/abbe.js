// Native 64 × 64 scalar Abbe aerial image, exact for the retained discrete
// sources, diffraction orders, Q1 interpolation and first-order pose model.
// We sum products of coherent order pairs at identical source coordinates.
// A small separable inverse Fourier sum then gives the intensity grid.
const tau = 2*Math.PI

function projector(key, count, info, block) {
  const base = block(key+'.base', count), slope = block(key+'.slope', count)
  const paths = info.surfaces.map(m => {
    const tag = key+'.'+m.id
    return { node: block(tag+'.node', count), ray: block(tag+'.ray', count*5), row: 3*m.grid[1] }
  })
  return (surfaces, angle) => {
    const phase = new Float64Array(count)
    for (let j = 0; j < count; j++) phase[j] = base[j]+slope[j]*angle
    for (let i = 0; i < paths.length; i++) {
      const { node, ray, row } = paths[i]
      const u = surfaces[i]
      for (let j = 0, t = 0; j < count; j++, t += 5) {
        const x = ray[t], y = ray[t+1], a = 3*node[j], b = a+row
        let delta = 0
        for (let d = 0; d < 3; d++) {
          const p = a+d, q = b+d
          const north = (1-x)*u[p] + x*u[p+3]
          const south = (1-x)*u[q] + x*u[q+3]
          delta += ray[t+2+d]*((1-y)*north + y*south)
        }
        phase[j] += delta
      }
    }
    return phase
  }
}

function rmsAndResidual(phase, q) {
  const n = phase.length
  let p0 = 0, p1 = 0, p2 = 0
  for (let i = 0; i < n; i++) {
    p0 += q[i]*phase[i]
    p1 += q[i+n]*phase[i]
    p2 += q[i+2*n]*phase[i]
  }
  let total = 0
  for (let i = 0; i < n; i++) {
    const x = phase[i] - (p0*q[i]+p1*q[i+n]+p2*q[i+2*n])
    phase[i] = x
    total += x*x
  }
  return Math.sqrt(total/n)
}

export function transform(meta, orders, mask, wavelength) {
  const { n, ns, modes } = meta
  let freq = 0
  const pairs = []
  // a · conj(b), evaluated only within the same source (partial coherence).
  for (let a = 0; a < modes; a++) {
    for (let b = 0; b < modes; b++) {
      if (orders[3*a] !== orders[3*b]) continue
      const i = orders[3*a+1]-orders[3*b+1]
      const j = orders[3*a+2]-orders[3*b+2]
      freq = Math.max(freq, Math.abs(i), Math.abs(j))
      pairs.push([a,b,i,j])
    }
  }
  if (freq >= n/2) throw new RangeError('衍射级次超过成像网格可分辨频率。')
  const side = 2*freq+1
  const plan = new Uint16Array(3*pairs.length)
  for (let k = 0; k < pairs.length; k++) {
    const [a,b,i,j] = pairs[k]
    plan[3*k] = a
    plan[3*k+1] = b
    plan[3*k+2] = (j+freq)*side+i+freq
  }
  const cos = new Float64Array(side*n), sin = new Float64Array(side*n)
  for (let ix = 0; ix < n; ix++) {
    for (let k = 0; k < side; k++) {
      const a = tau*(k-freq)*(ix-n/2)/n
      cos[side*ix+k] = Math.cos(a)
      sin[side*ix+k] = Math.sin(a)
    }
  }
  const re = new Float64Array(modes), im = new Float64Array(modes)
  const hr = new Float64Array(side*side), hi = new Float64Array(side*side)
  const xr = new Float64Array(side), xi = new Float64Array(side)
  const freqToNm = meta.period/tau
  return (phase, full) => {
    for (let i = 0; i < modes; i++) {
      const a = tau/wavelength*phase[i], c = Math.cos(a), s = Math.sin(a)
      re[i] = mask[2*i]*c-mask[2*i+1]*s
      im[i] = mask[2*i]*s+mask[2*i+1]*c
    }
    hr.fill(0)
    hi.fill(0)
    for (let k = 0; k < plan.length; k += 3) {
      const a = plan[k], b = plan[k+1], v = plan[k+2]
      hr[v] += re[a]*re[b]+im[a]*im[b]
      hi[v] += im[a]*re[b]-re[a]*im[b]
    }
    // The first circular moments use the coefficients at (-1,0), (0,-1).
    const dc = freq*(side+1)
    const xCenter = Math.atan2(hi[dc-1], hr[dc-1])*freqToNm
    const yCenter = Math.atan2(hi[dc-side], hr[dc-side])*freqToNm
    const image = full ? new Float64Array(n*n) : null
    const profile = new Float64Array(n)
    const column = 5*n/8
    for (let x = full ? 0 : column; x < (full ? n : column+1); x++) {
      for (let j = 0; j < side; j++) {
        let a = 0, b = 0
        for (let i = 0; i < side; i++) {
          const k = j*side+i, p = x*side+i
          a += hr[k]*cos[p]-hi[k]*sin[p]
          b += hr[k]*sin[p]+hi[k]*cos[p]
        }
        xr[j] = a
        xi[j] = b
      }
      for (let y = 0; y < n; y++) {
        let value = 0
        for (let j = 0; j < side; j++) {
          const k = y*side+j
          value += xr[j]*cos[k]-xi[j]*sin[k]
        }
        value /= ns
        if (image) image[y*n+x] = value
        if (x === column) profile[y] = value
      }
    }
    return { image, profile, xCenter, yCenter }
  }
}

function interpolate(profile, x, spacing) {
  const t = x/spacing + profile.length/2
  const j = Math.floor(t)
  return profile[j] + (t-j)*(profile[j+1]-profile[j])
}

export function measure(meta, transformed, reference, rms) {
  const { level, period, n } = meta
  const { xCenter, yCenter, profile } = transformed
  const spacing = period/n
  const wrap = d => (d + 1.5*period) % period - period/2
  const centroid_nm = [wrap(xCenter-reference[0]),wrap(yCenter-reference[1])]
  const edges_nm = [], cd_nm = []
  let contrast_loss = -Infinity
  for (let i = 0; i < 4; i++) {
    const position = (2*i-3)*period/8, sign = i%2 ? -1 : 1
    let root = null, count = 0
    for (let j = 0; j < n-1; j++) {
      const low = profile[j]-level, high = profile[j+1]-level
      if (!(low*high < 0 && (high-low)*sign > 0)) continue
      const r = (j-n/2)*spacing - low*spacing/(high-low)
      if (Math.abs(r-position) <= 8) { count++; root = r }
    }
    edges_nm.push(count === 1 ? root : null)
    const lo = interpolate(profile, position-sign*period/12, spacing)
    const hi = interpolate(profile, position+sign*period/12, spacing)
    const margin = Math.min(level-lo, hi-level)
    contrast_loss = Math.max(contrast_loss, 1-margin/reference[8+i])
  }
  for (let j = 0; j < 2; j++) {
    const a = edges_nm[2*j], b = edges_nm[2*j+1]
    cd_nm.push(a === null || b === null ? null : b-a-reference[6+j])
  }
  const roots = edges_nm.filter(v => v !== null).length
  const score = roots === 4 ? Math.max(rms/.65,
    Math.abs(centroid_nm[0])/1.2, Math.abs(centroid_nm[1])/1.2,
    Math.abs(cd_nm[0])/1.5, Math.abs(cd_nm[1])/1.5, contrast_loss/.18) : null
  return { field_mm:meta.mm, rms_nm:rms, centroid_nm, cd_nm, edges_nm, roots,
    contrast_loss, score, passed:score !== null && score <= 1 }
}

function field(index, meta, info, block) {
  const p = 'F'+index+'.p', a = 'F'+index+'.a'
  const { n, modes, pupil, period } = meta
  const uv = block(p+'.uv', 2*pupil)
  const q = block(p+'.q', 3*pupil)
  const pupilOpd = projector(p, pupil, info, block)
  const orderOpd = projector(a, modes, info, block)
  const image = transform(meta, block(a+'.modes', 3*modes), block(a+'.mask', 2*modes), info.wavelength_nm)
  const ref = block(a+'.measure', 12)
  const axis = Float64Array.from({length:n}, (_, i) => (i-n/2)*period/n)
  return (surfaces, angle, detail) => {
    // Only the RMS branch removes piston and tilt. Image shifts retain tilt.
    const residual = pupilOpd(surfaces, angle)
    const rms = rmsAndResidual(residual, q)
    const transformed = image(orderOpd(surfaces, angle), detail)
    const value = measure(meta, transformed, ref, rms)
    if (detail) {
      value.opd_nm = {shape:[pupil], data:residual, pupil_xy:uv.slice()}
      value.wafer = {shape:[n,n], data:transformed.image, sample_stride:1, axis_nm:axis.slice(), native_shape:[n,n]}
    }
    return value
  }
}

export function optics({ info, block }) {
  const fields = info.fields.map((m,i) => field(i,m,info,block))
  return (surfaces, angle, detail) => fields.map(fn => fn(surfaces, angle, detail))
}
