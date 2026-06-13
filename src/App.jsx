import { useEffect, useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import { useDueAlerts } from './hooks/useDueAlerts'
import { unlockAudio } from './utils/alarm'
import {
  getNotificationPermission,
  requestNotificationPermission,
} from './utils/notifications'
import './App.css'

const STORAGE_KEY = 'todo-list-items'

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function App() {
  const [todos, setTodos] = useState(loadTodos)
  const [input, setInput] = useState('')
  const [notificationStatus, setNotificationStatus] = useState(
    getNotificationPermission,
  )

  useDueAlerts(todos, setTodos)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = (text, dueAt = null) => {
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text,
        done: false,
        dueAt,
        notified: false,
      },
    ])
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const enableAlerts = async () => {
    await unlockAudio()
    const permission = await requestNotificationPermission()
    setNotificationStatus(permission)
  }

  const remainingCount = todos.filter((todo) => !todo.done).length
  const showAlertButton =
    notificationStatus === 'default' || notificationStatus === 'denied'

  return (
    <div className="app">
      <header className="app__header">
        <h1>Todo List</h1>
        <p className="app__count">
          未完了: {remainingCount} / {todos.length}
        </p>
        {notificationStatus === 'unsupported' && (
          <p className="app__alert-status app__alert-status--warn">
            このブラウザは通知に対応していません（音のみ鳴ります）
          </p>
        )}
        {notificationStatus === 'granted' && (
          <p className="app__alert-status app__alert-status--ok">
            通知とアラームが有効です
          </p>
        )}
        {showAlertButton && notificationStatus !== 'unsupported' && (
          <button
            type="button"
            className="app__alert-button"
            onClick={enableAlerts}
          >
            通知とアラームを有効にする
          </button>
        )}
      </header>

      <TodoInput value={input} onChange={setInput} onAdd={addTodo} />

      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </div>
  )
}

export default App
