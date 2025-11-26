import { createContext, useContext, useState, useEffect, useRef } from 'react'

const TodoContext = createContext()

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem('todos')
      return savedTodos ? JSON.parse(savedTodos) : []
    } catch (error) {
      console.error('Error loading todos from localStorage:', error)
      return []
    }
  })

  const [history, setHistory] = useState(() => {
    try {
      const savedHistory = localStorage.getItem('todoHistory')
      return savedHistory ? JSON.parse(savedHistory) : []
    } catch (error) {
      console.error('Error loading history from localStorage:', error)
      return []
    }
  })

  const alertedReminders = useRef(new Set())

  // Save todos to localStorage whenever they change
  useEffect(() => {
    try {
      const todosString = JSON.stringify(todos)
      // Check if data is too large for localStorage (limit is usually 5-10MB)
      if (todosString.length > 4 * 1024 * 1024) { // 4MB warning
        console.warn('Todo data is very large. Consider removing some file attachments.')
      }
      localStorage.setItem('todos', todosString)
    } catch (error) {
      console.error('Error saving todos to localStorage:', error)
      if (error.name === 'QuotaExceededError') {
        alert('Storage limit exceeded! Please remove some file attachments or delete old todos.')
      }
    }
  }, [todos])

  // Save history to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('todoHistory', JSON.stringify(history))
    } catch (error) {
      console.error('Error saving history to localStorage:', error)
    }
  }, [history])

  // Check for reminders periodically
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date().getTime()
      todos.forEach(todo => {
        if (todo.reminder && !todo.completed && !alertedReminders.current.has(todo.id)) {
          const reminderTime = new Date(todo.reminder).getTime()
          if (reminderTime <= now) {
            // Show browser notification if permission is granted
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('To Do Reminder', {
                body: todo.text,
                icon: '/favicon.ico'
              })
            } else if ('Notification' in window && Notification.permission === 'default') {
              Notification.requestPermission()
            }
            
            // Show alert as fallback
            alert(`Reminder: ${todo.text}`)
            alertedReminders.current.add(todo.id)
          }
        }
      })
    }

    // Check every 30 seconds for better accuracy
    const interval = setInterval(checkReminders, 30000)
    
    // Initial check
    checkReminders()

    return () => clearInterval(interval)
  }, [todos])

  // Request notification permission on mount
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }, [])

  const addHistoryEntry = (action, todoId, todoText, timestamp) => {
    const entry = {
      id: Date.now(),
      action, // 'added', 'completed', 'uncompleted', 'deleted'
      todoId,
      todoText,
      timestamp: timestamp || new Date().toISOString()
    }
    setHistory(prev => [entry, ...prev])
  }

  const addTodo = (text, reminder = null, notes = null, files = []) => {
    try {
      if (text.trim() !== '') {
        const newTodo = {
          id: Date.now(),
          text: text.trim(),
          completed: false,
          reminder: reminder || null,
          notes: notes || null,
          files: Array.isArray(files) ? files : []
        }
        setTodos([...todos, newTodo])
        addHistoryEntry('added', newTodo.id, newTodo.text)
      }
    } catch (error) {
      console.error('Error adding todo:', error)
      alert('Error adding todo. Please try again.')
    }
  }

  const getTodoById = (id) => {
    return todos.find(t => t.id === id)
  }

  const toggleTodo = (id) => {
    const todo = todos.find(t => t.id === id)
    if (todo) {
      const newCompleted = !todo.completed
      setTodos(todos.map(t =>
        t.id === id ? { ...t, completed: newCompleted } : t
      ))
      addHistoryEntry(
        newCompleted ? 'completed' : 'uncompleted',
        id,
        todo.text
      )
    }
  }

  const deleteTodo = (id) => {
    const todo = todos.find(t => t.id === id)
    if (todo) {
      setTodos(todos.filter(t => t.id !== id))
      alertedReminders.current.delete(id)
      addHistoryEntry('deleted', id, todo.text)
    }
  }

  const clearAllHistory = () => {
    setHistory([])
  }

  const deleteSelectedHistory = (selectedIds) => {
    setHistory(prev => prev.filter(entry => !selectedIds.includes(entry.id)))
  }

  const value = {
    todos,
    history,
    addTodo,
    toggleTodo,
    deleteTodo,
    getTodoById,
    clearAllHistory,
    deleteSelectedHistory
  }

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  )
}

export function useTodos() {
  const context = useContext(TodoContext)
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider')
  }
  return context
}

