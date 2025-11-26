function TodoItem({ todo, onToggle, onDelete, onClick }) {
  const formatReminderDate = (reminder) => {
    if (!reminder) return null
    const date = new Date(reminder)
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const reminderDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
    
    const options = { 
      month: 'short', 
      day: 'numeric', 
      year: reminderDate.getTime() === today.getTime() ? undefined : 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }
    
    return date.toLocaleDateString('en-US', options)
  }

  const handleClick = (e) => {
    // Don't trigger if clicking on checkbox or delete button
    if (e.target.type === 'checkbox' || e.target.closest('.delete-button')) {
      return
    }
    if (onClick) {
      onClick(todo)
    }
  }

  return (
    <li 
      className={`todo-item ${todo.completed ? 'completed' : ''} ${onClick ? 'clickable' : ''}`}
      onClick={handleClick}
    >
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        onClick={(e) => e.stopPropagation()}
      />
      <div className="todo-content">
        <span className="todo-text">{todo.text}</span>
        {todo.reminder && !todo.completed && (
          <span className={`reminder-badge ${new Date(todo.reminder) <= new Date() ? 'reminder-past' : ''}`}>
            ⏰ {formatReminderDate(todo.reminder)}
          </span>
        )}
        {(todo.notes || (todo.files && todo.files.length > 0)) && (
          <span className="has-details-badge">📋 Has details</span>
        )}
      </div>
      <button
        className="delete-button"
        onClick={(e) => {
          e.stopPropagation()
          onDelete(todo.id)
        }}
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem

