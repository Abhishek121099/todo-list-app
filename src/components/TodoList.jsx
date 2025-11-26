import TodoItem from './TodoItem'

function TodoList({ todos, onToggle, onDelete, onTodoClick }) {
  if (todos.length === 0) {
    return (
      <div className="todos-container">
        <p className="empty-message">
          No tasks yet. Add one above!
        </p>
      </div>
    )
  }

  return (
    <div className="todos-container">
      <ul className="todo-list">
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onClick={onTodoClick}
          />
        ))}
      </ul>
    </div>
  )
}

export default TodoList

