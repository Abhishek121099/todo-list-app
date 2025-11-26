import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import TodoList from '../components/TodoList'
import TodoInput from '../components/TodoInput'
import Stats from '../components/Stats'
import Navigation from '../components/Navigation'
import TodoDetailModal from '../components/TodoDetailModal'

function Home() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()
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
        <h1>To Do List</h1>
        <TodoInput onAdd={addTodo} />
        <TodoList 
          todos={todos} 
          onToggle={toggleTodo} 
          onDelete={deleteTodo}
          onTodoClick={handleTodoClick}
        />
        {todos.length > 0 && <Stats todos={todos} />}
      </div>
      {selectedTodo && (
        <TodoDetailModal todo={selectedTodo} onClose={handleCloseModal} />
      )}
    </div>
  )
}

export default Home

