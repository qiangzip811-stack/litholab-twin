import test from 'node:test'
import {
  verifyRays,verifyReference,verifyActuation,verifyEnergy,verifyCodec,verifyErrors,verifyRecheck,verifyGates,verifyRecordedTrajectory
} from './numerics.mjs'

test('G3 three-field entrance pupils, mirror normals, world axes and reflection law',verifyRays)
test('Nine full-order chief rays compared with native normal and vector reconstructions',verifyReference)
test('M2.Ry leaves upstream forward heat and downstream reverse intercepts fixed',verifyActuation)
test('All nominal diffraction powers and energy ledger on fixed object launches',verifyEnergy)
test('121 reconstructed E04 vectors compared against procedural G3 states',verifyCodec)
test('Reject corrupt payloads, misregistered states and reference mixing',verifyErrors)
test('Re-traced native wavefront, Abbe and three independent archived FE states',verifyRecheck)
test('Threshold disagreement, over-limit results and missing roots',verifyGates)
test('All 121 recorded optical rechecks',verifyRecordedTrajectory)
