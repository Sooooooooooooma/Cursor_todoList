import { formatDueDate, getDueStatus } from '../utils/formatDueDate'

function TodoItem({ todo, onToggle, onDelete }) {
  const dueStatus = getDueStatus(todo.dueAt, todo.done)

  return (
    <li
      className={`todo-item${todo.done ? ' todo-item--done' : ''}${dueStatus !== 'none' ? ` todo-item--${dueStatus}` : ''}`}
    >
      <label className="todo-item__label">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        <span className="todo-item__content">
          <span className="todo-item__text">{todo.text}</span>
          {todo.dueAt && (
            <time
              className={`todo-item__due todo-item__due--${dueStatus}`}
              dateTime={todo.dueAt}
            >
              期限: {formatDueDate(todo.dueAt)}
            </time>
          )}
        </span>
      </label>
      <button
        type="button"
        className="todo-item__delete"
        onClick={() => onDelete(todo.id)}
        aria-label="削除"
      >
        削除
      </button>
    </li>
  )
}

export default TodoItem
