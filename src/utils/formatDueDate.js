export function formatDueDate(dueAt) {
  return new Date(dueAt).toLocaleString('ja-JP', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getDueStatus(dueAt, done) {
  if (!dueAt || done) return 'none'

  const diff = new Date(dueAt).getTime() - Date.now()
  if (diff <= 0) return 'overdue'
  if (diff <= 60 * 60 * 1000) return 'soon'
  return 'normal'
}
