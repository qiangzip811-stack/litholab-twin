// A controlled counterfactual: replace one displacement field or the M2.Ry
// increment while keeping every other optical input exactly as observed.
// This is conditional sensitivity; terms need not add up to a total error.
const METRICS = {
  rms:      {limit:.65, unit:'nm', axes:[null], get:f=>f.rms_nm},
  centroid: {limit:1.2, unit:'nm', axes:['x','y'], get:(f,a)=>f.centroid_nm[a === 'x' ? 0 : 1]},
  cd:       {limit:1.5, unit:'nm', axes:['1','2'], get:(f,a)=>f.cd_nm[Number(a)-1]},
  contrast: {limit:.18, unit:'1', axes:[null], get:f=>f.contrast_loss},
  roots:    {limit:4, unit:'个', axes:[null], get:f=>f.roots}
}

function worstMetric(fields) {
  const incomplete = fields.filter(f=>f.roots !== 4)
  if (incomplete.length) {
    const field = incomplete.reduce((a,b)=>b.roots < a.roots ? b : a)
    return {field_mm:field.field_mm,key:'roots',axis:null,value:field.roots,limit:4,unit:'个',ratio:null}
  }
  let worst = null
  for (const f of fields) {
    for (const key of ['rms','centroid','cd','contrast']) {
      const metric = METRICS[key]
      for (const axis of metric.axes) {
        const value = metric.get(f,axis)
        const ratio = (key === 'contrast' ? value : Math.abs(value))/metric.limit
        if (!worst || ratio > worst.ratio) {
          worst = {field_mm:f.field_mm,key,axis,value,unit:metric.unit,limit:metric.limit,ratio}
        }
      }
    }
  }
  return worst
}

function summary(fields) {
  const score = fields.some(x=>x.score === null) ? null : Math.max(...fields.map(x=>x.score))
  return {score,passed:score !== null && score <= 1,fields}
}

export function makeAttribution(mechanical, measure) {
  return function attribute(state, referenceState) {
    const now = mechanical(state,false,true).displacements
    const ref = mechanical(referenceState,false,true).displacements
    const angle = state.actual.angle, refAngle = referenceState.actual.angle
    const evaluate = (u,a) => summary(measure(u,a,false))
    const current = evaluate(now,angle), reference = evaluate(ref,refAngle)
    const worst = worstMetric(current.fields)
    const {key,field_mm,axis,limit} = worst
    const tests = []
    for (let i = 0; i < 7; i++) {
      const id = i < 6 ? 'M'+(i+1) : 'M2.Ry'
      const label = i < 6 ? id+' 热弹位移' : 'M2 局部转角'
      const replacement = now.slice()
      if (i < 6) replacement[i] = ref[i]
      const result = evaluate(replacement,i < 6 ? angle : refAngle)
      const value = METRICS[key].get(result.fields.find(f=>f.field_mm === field_mm),axis)
      const deltaJ = result.score === null || current.score === null ? null : current.score-result.score
      let relief = null
      if (Number.isFinite(value)) {
        if (key === 'roots') relief = value-worst.value
        else if (key === 'contrast') relief = worst.value-value
        else relief = Math.abs(worst.value)-Math.abs(value)
      }
      const ratioRelief = key === 'roots' || relief === null ? null : relief/limit
      tests.push({id,label,...result,deltaJ,value,relief,ratioRelief})
    }
    // Suppress numerical round-off and do not rank any branch whose CD
    // becomes undefined above an already valid screening point.
    const admissible = tests.filter(t =>
      (key === 'roots' || t.score !== null) && t.relief !== null && t.relief > 1e-12)
    const best = admissible.reduce((prev,x)=>!prev || x.relief > prev.relief ? x : prev,null)
    return {time_s:state.time_s,reference_s:referenceState.time_s,current,reference,worst,
      tests,best:best?.id ?? null,experimental:state.experimental || referenceState.experimental}
  }
}
