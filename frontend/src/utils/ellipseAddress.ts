export function ellipseAddress(addr?: string, width: number = 6) {
  if (!addr) return ''
  return `${addr.slice(0, width)}…${addr.slice(-width)}`
}
