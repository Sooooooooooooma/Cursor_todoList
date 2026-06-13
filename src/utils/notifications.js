export function getNotificationPermission() {
  if (!('Notification' in window)) return 'unsupported'
  return Notification.permission
}

export function showDueNotification(todo) {
  if (!('Notification' in window)) return
  if (Notification.permission !== 'granted') return

  new Notification('期限です', {
    body: todo.text,
  })
}

export async function requestNotificationPermission() {
  if (!('Notification' in window)) return 'unsupported'
  if (Notification.permission === 'granted') return 'granted'
  if (Notification.permission === 'denied') return 'denied'
  return Notification.requestPermission()
}
