// Opaque handles for this Worker only. A handle may cross postMessage, but
// the caller cannot submit replacement coefficients or thermal coordinates.
const capacity = 2048

export function makeCheckpoints(validate) {
  const states = new Map()
  let handles = new WeakMap()
  let serial = 0

  function newKey() {
    const random = new Uint32Array(4)
    if (globalThis.crypto?.getRandomValues) {
      globalThis.crypto.getRandomValues(random)
    } else {
      // Session uniqueness in older offline environments. Handles must never
      // be treated as a network authentication or file interchange protocol.
      for (let i=0; i<4; i++) random[i] = Math.floor(Math.random()*2**32)
    }
    return 'g3-'+(++serial).toString(36)+'-'+Array.from(random,v=>v.toString(16).padStart(8,'0')).join('')
  }
  function forget(key) {
    const state = states.get(key)
    if (!state) return false
    handles.delete(state)
    return states.delete(key)
  }
  function checkpoint(state) {
    validate(state)
    let key = handles.get(state)
    if (key) states.delete(key)
    else {
      key = newKey()
      if (states.size >= capacity) forget(states.keys().next().value)
      handles.set(state,key)
    }
    states.set(key,state)
    return key
  }
  function restore(key) {
    const state = states.get(key)
    if (!state) throw new Error('此热状态已不在当前计算会话中，请回到原始工况重新推演。')
    // Retain recently resumed branches when the working set reaches capacity.
    states.delete(key)
    states.set(key,state)
    return state
  }
  function clearCheckpoints() {
    states.clear()
    handles = new WeakMap()
  }
  return { checkpoint, restore, forget, clearCheckpoints }
}
