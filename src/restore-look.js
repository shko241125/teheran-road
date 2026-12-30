// Only used inside the single-file edition. Copy exact slices from Isol's
// already decoded GLB. The table is [output offset, base offset, length].
export function restoreLook(data, base) {
  const table = new DataView(data.buffer, data.byteOffset, data.byteLength)
  const output = new Uint8Array(table.getUint32(0, true))
  const end = 8 + table.getUint32(4, true) * 12
  let next = 0,
    source = end
  for (let i = 8; i < end; i += 12) {
    const offset = table.getUint32(i, true)
    const from = table.getUint32(i + 4, true)
    const length = table.getUint32(i + 8, true)
    if (offset < next || from + length > base.length) throw Error('Invalid costume slice')
    const count = offset - next
    output.set(data.subarray(source, source + count), next)
    source += count
    output.set(base.subarray(from, from + length), offset)
    next = offset + length
  }
  if (data.length - source !== output.length - next) throw Error('Truncated costume')
  output.set(data.subarray(source), next)
  return output
}
