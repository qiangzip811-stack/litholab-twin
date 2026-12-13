// Sensor and energy observation matrices. The temperatures are virtual
// readouts at coordinates of the original Q1 model, with no synthetic noise.
import probes from '../../data/solver/probes.json' with {type:'json'}

function dot(a,b) {
  let v = 0
  for (let i=0; i<a.length; i++) v += a[i]*b[i]
  return v
}

function difference(a,x,y,dt) {
  if (!dt) return 0
  let v = 0
  for (let i=0; i<a.length; i++) v += a[i]*(x[i]-y[i])
  return v/dt
}

export function diagnosticsFor(state, record, models, drives, info) {
  const {z, previousZ, dt, absorption} = record
  const mirrors = models.map((model,i) => {
    const {id, projection, xyz_mm} = probes.mirrors[i]
    const q = projection, x = z[i], prev = previousZ?.[i]
    const sensors = xyz_mm.map((p,k)=>({id:id+'.T'+(k+1), side:k<2?'front':'back',
      xyz_mm:p.slice(), dT_K:dot(q[k],x)}))
    const fluid_dT_K = dot(model.fluid,x)
    const flow = i === 0 ? state.actual.flow : model.flow
    const inlet = drives[i]?.[4] ?? 0
    const liquid_removal_W = flow*info.cp*(fluid_dT_K-inlet)
    const solid_storage_W = difference(q[6],x,prev,dt)
    const liquid_storage_W = difference(q[7],x,prev,dt)
    const support_W = dot(q[8],x), radiation_W = dot(q[9],x)
    const solid_to_liquid_W = dot(q[10],x)
    const absorbed_W = absorption[i]*state.actual.power
    const ir_W = drives[i] ? drives[i].slice(0,4).reduce((a,b)=>a+b,0) : 0
    const imbalance_W = absorbed_W+ir_W-support_W-radiation_W-liquid_removal_W-solid_storage_W-liquid_storage_W
    const liquid_imbalance_W = solid_to_liquid_W-liquid_removal_W-liquid_storage_W
    return {id,sensors,fluid_dT_K,flow_kg_s:flow,inlet_dT_K:inlet,absorbed_W,ir_W,
      support_W,radiation_W,liquid_removal_W,solid_to_liquid_W,solid_storage_W,liquid_storage_W,
      imbalance_W,liquid_imbalance_W}
  })
  return {time_s:state.time_s,dt_s:dt,experimental:state.experimental,source:'projected Q1 sensors',mirrors}
}
