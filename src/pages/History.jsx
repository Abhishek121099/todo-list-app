import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import Navigation from '../components/Navigation'
import TodoDetailModal from '../components/TodoDetailModal'

function History() {
  const { history, getTodoById, clearAllHistory, deleteSelectedHistory } = useTodos()
  const [selectedTodo, setSelectedTodo] = useState(null)
  const [selectedHistoryIds, setSelectedHistoryIds] = useState(new Set())
  const [isSelectMode, setIsSelectMode] = useState(false)

  const handleItemClick = (entry) => {
    if (isSelectMode) {
      // Toggle selection
      setSelectedHistoryIds(prev => {
        const newSet = new Set(prev)
        if (newSet.has(entry.id)) {
          newSet.delete(entry.id)
        } else {
          newSet.add(entry.id)
        }
        return newSet
      })
    } else {
      // Open detail modal
      const todo = getTodoById(entry.todoId)
      if (todo) {
        setSelectedTodo(todo)
      }
    }
  }

  const handleCloseModal = () => {
    setSelectedTodo(null)
  }

  const handleToggleSelectMode = () => {
    setIsSelectMode(!isSelectMode)
    setSelectedHistoryIds(new Set())
  }

  const handleSelectAll = () => {
    if (selectedHistoryIds.size === history.length) {
      setSelectedHistoryIds(new Set())
    } else {
      setSelectedHistoryIds(new Set(history.map(entry => entry.id)))
    }
  }

  const handleDeleteSelected = () => {
    if (selectedHistoryIds.size === 0) {
      alert('Please select at least one history item to delete.')
      return
    }
    
    if (window.confirm(`Are you sure you want to delete ${selectedHistoryIds.size} selected history item(s)?`)) {
      deleteSelectedHistory(Array.from(selectedHistoryIds))
      setSelectedHistoryIds(new Set())
      setIsSelectMode(false)
    }
  }

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all history? This action cannot be undone.')) {
      clearAllHistory()
      setSelectedHistoryIds(new Set())
      setIsSelectMode(false)
    }
  }

  const getActionLabel = (action) => {
    switch (action) {
      case 'added':
        return 'Added'
      case 'completed':
        return 'Completed'
      case 'uncompleted':
        return 'Uncompleted'
      case 'deleted':
        return 'Deleted'
      default:
        return action
    }
  }

  const getActionColor = (action) => {
    switch (action) {
      case 'added':
        return '#4caf50'
      case 'completed':
        return '#2196f3'
      case 'uncompleted':
        return '#ff9800'
      case 'deleted':
        return '#f44336'
      default:
        return '#666'
    }
  }

  return (
    <div className="app">
      <Navigation />
      <div className="container">
        <h1>Edit History</h1>
        {history.length === 0 ? (
          <p className="empty-message">
            No history yet. Start making changes to see your activity!
          </p>
        ) : (
          <div className="history-list">
            <div className="history-header">
              <div className="history-header-top">
                <p className="history-count">Total Actions: {history.length}</p>
                <div className="history-actions">
                  <button 
                    className="history-action-button select-mode-button"
                    onClick={handleToggleSelectMode}
                  >
                    {isSelectMode ? 'Cancel Selection' : 'Select Items'}
                  </button>
                  {isSelectMode && (
                    <>
                      <button 
                        className="history-action-button select-all-button"
                        onClick={handleSelectAll}
                      >
                        {selectedHistoryIds.size === history.length ? 'Deselect All' : 'Select All'}
                      </button>
                      <button 
                        className="history-action-button delete-selected-button"
                        onClick={handleDeleteSelected}
                        disabled={selectedHistoryIds.size === 0}
                      >
                        Delete Selected ({selectedHistoryIds.size})
                      </button>
                    </>
                  )}
                  <button 
                    className="history-action-button clear-all-button"
                    onClick={handleClearAll}
                  >
                    Clear All History
                  </button>
                </div>
              </div>
            </div>
            <ul className="history-items">
              {history.map(entry => {
                const todo = getTodoById(entry.todoId)
                const isClickable = todo !== undefined
                const isSelected = selectedHistoryIds.has(entry.id)
                return (
                  <li 
                    key={entry.id} 
                    className={`history-item ${isSelectMode ? 'select-mode' : ''} ${isSelected ? 'selected' : ''} ${isClickable && !isSelectMode ? 'clickable' : ''}`}
                    onClick={() => handleItemClick(entry)}
                  >
                    {isSelectMode && (
                      <input
                        type="checkbox"
                        className="history-checkbox"
                        checked={isSelected}
                        onChange={() => handleItemClick(entry)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    )}
                    <div className="history-action-badge" style={{ backgroundColor: getActionColor(entry.action) }}>
                      {getActionLabel(entry.action)}
                    </div>
                    <div className="history-content">
                      <p className="history-text">{entry.todoText}</p>
                      <p className="history-time">
                        {new Date(entry.timestamp).toLocaleString()}
                      </p>
                      {isClickable && !isSelectMode && (
                        <p className="history-hint">Click to view details</p>
                      )}
                      {isSelectMode && (
                        <p className="history-hint">Click to select/deselect</p>
                      )}
                    </div>
                  </li>
                )
              })}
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

export default History

