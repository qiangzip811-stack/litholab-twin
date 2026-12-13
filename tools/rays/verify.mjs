import {writeFileSync} from 'node:fs'
import {
  verifyRays,verifyReference,verifyActuation,verifyEnergy,verifyCodec,verifyErrors,verifyRecheck,verifyGates,verifyRecordedTrajectory
} from '../../tests/rays/numerics.mjs'

const report={
  prescription:verifyRays(), archivedCheck:verifyReference(), actuator:verifyActuation(),
  energy:verifyEnergy(), vectors:await verifyCodec(), guards:verifyErrors(),
  recheck:verifyRecheck(),gates:await verifyGates(),trajectory:verifyRecordedTrajectory()
}
const txt=JSON.stringify(report,null,2)+'\n'
if(process.argv.includes('--save'))writeFileSync(new URL('../../tests/rays/verification.json',import.meta.url),txt)
process.stdout.write(txt)
