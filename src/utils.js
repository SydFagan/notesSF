export function formatDate(timestamp) {
  const date = new Date(timestamp)
  const now = new Date()
  if (date.toDateString() === now.toDateString()) {
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  }
  return date.toLocaleDateString([], { month: 'short', day: 'numeric', year: '2-digit' })
}

export function formatFullDate(timestamp) {
  return new Date(timestamp).toLocaleString([], {
    dateStyle: 'long',
    timeStyle: 'short',
  })
}
