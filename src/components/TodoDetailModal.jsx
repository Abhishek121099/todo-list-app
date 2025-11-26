import { useEffect } from 'react'

function TodoDetailModal({ todo, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [onClose])

  if (!todo) return null

  const formatReminderDate = (reminder) => {
    if (!reminder) return null
    return new Date(reminder).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const downloadFile = (file, index) => {
    const link = document.createElement('a')
    link.href = file.data
    link.download = file.name
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Task Details</h2>
          <button className="modal-close-button" onClick={onClose}>
            ×
          </button>
        </div>
        
        <div className="modal-body">
          <div className="detail-section">
            <label className="detail-label">Task</label>
            <p className="detail-value">{todo.text}</p>
          </div>

          <div className="detail-section">
            <label className="detail-label">Status</label>
            <span className={`status-badge ${todo.completed ? 'completed' : 'pending'}`}>
              {todo.completed ? '✓ Completed' : '○ Pending'}
            </span>
          </div>

          <div className="detail-section">
            <label className="detail-label">Created</label>
            <p className="detail-value">{formatDate(todo.id)}</p>
          </div>

          {todo.reminder && (
            <div className="detail-section">
              <label className="detail-label">Reminder</label>
              <p className="detail-value reminder-text">
                ⏰ {formatReminderDate(todo.reminder)}
                {new Date(todo.reminder) <= new Date() && !todo.completed && (
                  <span className="reminder-overdue"> (Overdue)</span>
                )}
              </p>
            </div>
          )}

          {todo.notes && (
            <div className="detail-section">
              <label className="detail-label">Notes</label>
              <div className="detail-notes">
                {todo.notes.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </div>
          )}

          {todo.files && todo.files.length > 0 && (
            <div className="detail-section">
              <label className="detail-label">Attached Files ({todo.files.length})</label>
              <div className="detail-files">
                {todo.files.map((file, index) => (
                  <div key={index} className="file-item">
                    <span className="file-icon">
                      {file.type.startsWith('image/') ? '🖼️' : 
                       file.type.startsWith('video/') ? '🎥' :
                       file.type.startsWith('audio/') ? '🎵' :
                       file.type.includes('pdf') ? '📄' :
                       file.type.includes('word') || file.type.includes('document') ? '📝' :
                       file.type.includes('excel') || file.type.includes('spreadsheet') ? '📊' :
                       '📎'}
                    </span>
                    <span className="file-name">{file.name}</span>
                    <span className="file-size">({formatFileSize(file.size)})</span>
                    <button 
                      className="file-download-button"
                      onClick={() => downloadFile(file, index)}
                      title="Download file"
                    >
                      ⬇️
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TodoDetailModal

