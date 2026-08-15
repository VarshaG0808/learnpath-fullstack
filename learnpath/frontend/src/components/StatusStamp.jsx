export default function StatusStamp({ status }) {
  if (!status) return null
  const cls = `stamp stamp-${status.toLowerCase()}`
  return <span className={cls}>{status.replace('_', ' ')}</span>
}
