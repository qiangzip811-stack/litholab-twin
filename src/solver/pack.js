// Browser/worker-safe client. All coefficients are local to this site.
import manifest from '../../data/solver/manifest.json' with { type: 'json' }

const TYPES = new Map([['<f8', Float64Array], ['<f4', Float32Array],
  ['<u2', Uint16Array], ['<i2', Int16Array]])

export const asset = Object.freeze(manifest)

function bytesOf(data) {
  if (data instanceof ArrayBuffer) return new Uint8Array(data)
  if (!ArrayBuffer.isView(data)) throw new TypeError('六镜系数需要二进制数据。')
  const bytes = new Uint8Array(data.buffer, data.byteOffset, data.byteLength)
  return bytes.byteOffset % 8 ? bytes.slice() : bytes
}

async function download(url, signal, progress) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error('未能读取六镜系数，HTTP ' + response.status + '。')
  if (!response.body?.getReader) return new Uint8Array(await response.arrayBuffer())
  const bytes = new Uint8Array(asset.bytes)
  const reader = response.body.getReader()
  let position = 0, previous = 0
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      if (value.length + position > bytes.length) {
        await reader.cancel()
        throw new Error('六镜系数长度不符合清单。')
      }
      bytes.set(value, position)
      position += value.length
      const ratio = .98 * position / bytes.length
      if (ratio - previous >= .01) {
        previous = ratio
        progress(ratio)
      }
    }
  } finally {
    reader.releaseLock()
  }
  if (position !== bytes.length) throw new Error('下载未完成，请重试。')
  return bytes
}

export async function obtain({ base = './data/solver/', bytes, signal, onProgress } = {}) {
  const progress = typeof onProgress === 'function' ? onProgress : () => {}
  progress(0)
  const source = bytes === undefined
    ? await download(String(base).replace(/\/?$/, '/') + asset.binary, signal, progress)
    : bytesOf(bytes)
  if (source.byteLength !== asset.bytes) throw new Error('六镜计算包与当前网页版本不匹配。')
  if (globalThis.crypto?.subtle?.digest) {
    const id = await globalThis.crypto.subtle.digest('SHA-256', source)
    const digest = Array.from(new Uint8Array(id), b => b.toString(16).padStart(2, '0')).join('')
    if (digest !== asset.sha256) throw new Error('六镜计算包校验失败，请刷新后重试。')
  }
  if (signal?.aborted) throw signal.reason || new Error('已取消下载。')
  const parsed = unpack(source)
  progress(1)
  return parsed
}

function unpack(bytes) {
  if (new Uint8Array(new Uint16Array([1]).buffer)[0] !== 1) {
    throw new Error('当前设备不支持本计算包的字节序。')
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  const decode = new TextDecoder()
  const n = view.getUint32(8, true)
  const offset = view.getUint32(12, true)
  if (decode.decode(bytes.subarray(0, 8)) !== 'LLG3-v1\0' || n > 131072 ||
      offset !== 8 * Math.ceil((n + 16) / 8)) {
    throw new Error('无法识别的六镜计算包。')
  }
  const info = JSON.parse(decode.decode(bytes.subarray(16, 16 + n)))
  if (info.engine !== asset.model || info.surfaces.length !== 6 || info.fields.length !== 3 ||
      info.sourceSha256 !== asset.weights_sha256) throw new Error('模型系数版本不匹配。')
  const block = (key, size) => {
    const [start, type, shape] = info.blocks[key]
    const Type = TYPES.get(type)
    const length = shape.reduce((a, b) => a*b, 1)
    if (!Type || length !== size || start < 0 || offset + start + length * Type.BYTES_PER_ELEMENT > bytes.length) {
      throw new Error('六镜计算包有损坏的数据段。')
    }
    return new Type(bytes.buffer, bytes.byteOffset + offset + start, length)
  }
  return { info, block }
}
