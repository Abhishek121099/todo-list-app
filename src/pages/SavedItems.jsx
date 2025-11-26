import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import Navigation from '../components/Navigation'
import TodoDetailModal from '../components/TodoDetailModal'

function SavedItems() {
  const { todos } = useTodos()
  const [selectedTodo, setSelectedTodo] = useState(null)

  const handleTodoClick = (todo) => {
    setSelectedTodo(todo)
  }

  const handleCloseModal = () => {
    setSelectedTodo(null)
  }

  return (
    <div className="app">
      <Navigation />
      <div className="container">
        <h1>Saved Items</h1>
        {todos.length === 0 ? (
          <p className="empty-message">
            No saved items yet. Add tasks from the home page!
          </p>
        ) : (
          <div className="saved-items-list">
            <div className="saved-items-header">
              <p className="saved-count">Total Items: {todos.length}</p>
            </div>
            <ul className="todo-list">
              {todos.map(todo => (
                <li 
                  key={todo.id} 
                  className={`todo-item clickable ${todo.completed ? 'completed' : ''}`}
                  onClick={() => handleTodoClick(todo)}
                >
                  <div className="todo-info">
                    <span className="todo-status">
                      {todo.completed ? '✓ Completed' : '○ Pending'}
                    </span>
                    <span className="todo-text">{todo.text}</span>
                    <span className="todo-date">
                      Created: {new Date(todo.id).toLocaleDateString()}
                    </span>
                    {(todo.notes || (todo.files && todo.files.length > 0) || todo.reminder) && (
                      <span className="has-details-badge">📋 Has details</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      {selectedTodo && (
        <TodoDetailModal todo={selectedTodo} onClose={handleCloseModal} />
      )}
    </div>
  )
}

export default SavedItems

