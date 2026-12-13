import { obtain, asset } from './pack.js'
import { thermal, defaults, limits } from './thermal.js'
import { optics } from './abbe.js'
import { makePredictor } from './control.js'
import { makeAttribution } from './attribute.js'
import { makeCoupling } from './coupling.js'

export { defaults, limits, asset }

/**
 * Load the frozen G3 + F01 coefficients once for a branching session.
 * Pass an absolute base URL inside a Web Worker, or pass the file as bytes
 * for an offline viewer. Simulation never sends input data to a server.
 */
export async function loadSolver(options = {}) {
  const bundle = await obtain(options)
  const { initial, step, stepApplied, stepWithFootprints, mechanical, geometry, diagnostics, checkpoints } = thermal(bundle)
  const measure = optics(bundle)
  const { engine, base_K, zeroExpansion_K, wavelength_nm, step: step_s } = bundle.info

  function readMechanical(state, { detail = true, displacementsOnly = false } = {}) {
    const { mirrors } = mechanical(state, detail, displacementsOnly)
    return { ...state, mirrors }
  }

  function read(state, { detail = true } = {}) {
    const { mirrors, displacements } = mechanical(state, detail)
    const fields = measure(displacements, state.actual.angle, detail)
    const score = fields.some(f => f.score === null) ? null : Math.max(...fields.map(f => f.score))
    return { ...state, mirrors, fields, score,
      passed:score !== null && score <= 1,
      modelVersion:engine, modelHash:'sha256:'+asset.weights_sha256 }
  }

  const meta = Object.freeze({
    protocol:'euv-live/1', engineVersion:engine, modelHash:'sha256:'+asset.weights_sha256,
    thermalDOF:4666, reducedDOF:128, baseTemperature_K:base_K, Tzc_K:zeroExpansion_K,
    wavelength_nm, integrationStep_s:step_s, externalDispatch:false, inputDefaults:defaults,
    inputLimits:limits, field_mm:Object.freeze(bundle.info.fields.map(f => f.mm)),
    scoreLimits:Object.freeze({ wavefront_nm:.65, centroidAxis_nm:1.2, criticalDimension_nm:1.5, contrastLoss:.18 })
  })
  const predict = makePredictor(bundle, step, read, mechanical, measure)
  const attribute = makeAttribution(mechanical, measure)
  const coupledStep = makeCoupling(readMechanical, stepWithFootprints)
  return Object.freeze({ meta, initial, step, stepApplied, stepWithFootprints, coupledStep, readMechanical, geometry, diagnostics, read, predict, attribute, ...checkpoints })
}
