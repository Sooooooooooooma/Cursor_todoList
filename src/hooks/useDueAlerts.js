import { useEffect, useRef } from 'react'
import { playAlarm } from '../utils/alarm'
import { showDueNotification } from '../utils/notifications'

export function useDueAlerts(todos, setTodos) {
  const todosRef = useRef(todos)
  todosRef.current = todos

  useEffect(() => {
    const checkDueTodos = () => {
      const now = Date.now()
      const dueTodos = todosRef.current.filter(
        (todo) =>
          !todo.done &&
          todo.dueAt &&
          !todo.notified &&
          new Date(todo.dueAt).getTime() <= now,
      )

      if (dueTodos.length === 0) return

      dueTodos.forEach((todo) => showDueNotification(todo))
      playAlarm()

      const dueIds = new Set(dueTodos.map((todo) => todo.id))
      setTodos((prev) =>
        prev.map((todo) =>
          dueIds.has(todo.id) ? { ...todo, notified: true } : todo,
        ),
      )
    }

    checkDueTodos()
    const interval = setInterval(checkDueTodos, 10_000)
    return () => clearInterval(interval)
  }, [setTodos])
}
