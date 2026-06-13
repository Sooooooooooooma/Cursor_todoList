import { useState } from 'react'

function TodoInput({ value, onChange, onAdd }) {
  const [dueAt, setDueAt] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = value.trim()
    if (!text) return
    onAdd(text, dueAt || null)
    onChange('')
    setDueAt('')
  }

  return (
    <form className="todo-input" onSubmit={handleSubmit}>
      <input
        className="todo-input__field"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="新しいタスクを入力..."
        aria-label="新しいタスク"
      />
      <input
        className="todo-input__datetime"
        type="datetime-local"
        value={dueAt}
        onChange={(e) => setDueAt(e.target.value)}
        aria-label="期限"
      />
      <button className="todo-input__submit" type="submit">
        追加
      </button>
    </form>
  )
}

export default TodoInput
