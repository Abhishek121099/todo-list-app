import { useState } from 'react'

function TodoInput({ onAdd }) {
  const [inputValue, setInputValue] = useState('')
  const [showReminder, setShowReminder] = useState(false)
  const [reminderDate, setReminderDate] = useState('')
  const [reminderTime, setReminderTime] = useState('')
  const [showNotes, setShowNotes] = useState(false)
  const [notes, setNotes] = useState('')
  const [attachedFiles, setAttachedFiles] = useState([])

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files)
    const maxFileSize = 5 * 1024 * 1024 // 5MB limit
    
    files.forEach(file => {
      if (file.size > maxFileSize) {
        alert(`File "${file.name}" is too large. Maximum size is 5MB.`)
        return
      }

      const reader = new FileReader()
      reader.onload = (event) => {
        const fileData = {
          name: file.name,
          type: file.type,
          size: file.size,
          data: event.target.result // base64 data URL
        }
        setAttachedFiles(prev => [...prev, fileData])
      }
      reader.onerror = () => {
        alert(`Error reading file "${file.name}"`)
      }
      reader.readAsDataURL(file)
    })
    
    // Reset input to allow selecting same file again
    e.target.value = ''
  }

  const removeFile = (index) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    try {
      if (!inputValue.trim()) {
        return
      }

      let reminder = null
      if (showReminder && reminderDate && reminderTime) {
        try {
          // Combine date and time into ISO string
          const reminderDateTime = new Date(`${reminderDate}T${reminderTime}`)
          if (isNaN(reminderDateTime.getTime())) {
            throw new Error('Invalid date/time')
          }
          reminder = reminderDateTime.toISOString()
        } catch (error) {
          console.error('Error parsing reminder date/time:', error)
          alert('Invalid reminder date or time. Please check your input.')
          return
        }
      }
      
      const notesValue = showNotes && notes.trim() ? notes.trim() : null
      
      // Validate files before adding
      const validFiles = attachedFiles.filter(file => {
        if (!file || !file.data) {
          return false
        }
        return true
      })
      
      onAdd(inputValue, reminder, notesValue, validFiles)
      
      // Reset form only if add was successful
      setInputValue('')
      setShowReminder(false)
      setReminderDate('')
      setReminderTime('')
      setShowNotes(false)
      setNotes('')
      setAttachedFiles([])
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('Error adding task. Please try again.')
    }
  }

  const getMinDateTime = () => {
    const now = new Date()
    const year = now.getFullYear()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const day = String(now.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const getMinTime = () => {
    if (!reminderDate) return ''
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const selectedDate = new Date(reminderDate)
    
    if (selectedDate.getTime() === today.getTime()) {
      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes() + 1).padStart(2, '0')
      return `${hours}:${minutes}`
    }
    return ''
  }

  return (
    <form className="input-container" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new task..."
          className="todo-input"
        />
        <button type="submit" className="add-button">
          Add
        </button>
      </div>
      
      <div className="reminder-section">
        <label className="reminder-toggle">
          <input
            type="checkbox"
            checked={showReminder}
            onChange={(e) => setShowReminder(e.target.checked)}
            className="reminder-checkbox"
          />
          <span>Set Reminder</span>
        </label>
        
        {showReminder && (
          <div className="reminder-inputs">
            <input
              type="date"
              value={reminderDate}
              onChange={(e) => setReminderDate(e.target.value)}
              min={getMinDateTime()}
              className="reminder-date-input"
            />
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              min={getMinTime()}
              className="reminder-time-input"
            />
          </div>
        )}
      </div>

      <div className="notes-section">
        <label className="notes-toggle">
          <input
            type="checkbox"
            checked={showNotes}
            onChange={(e) => setShowNotes(e.target.checked)}
            className="notes-checkbox"
          />
          <span>Add Notes</span>
        </label>
        
        {showNotes && (
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes for this task..."
            className="notes-textarea"
            rows="4"
          />
        )}
      </div>

      <div className="files-section">
        <label className="files-label">
          <input
            type="file"
            onChange={handleFileChange}
            className="files-input"
            multiple
          />
          <span className="files-button">📎 Attach Files</span>
        </label>
        
        {attachedFiles.length > 0 && (
          <div className="attached-files">
            {attachedFiles.map((file, index) => (
              <div key={index} className="attached-file-item">
                <span className="file-item-name">{file.name}</span>
                <button
                  type="button"
                  className="file-remove-button"
                  onClick={() => removeFile(index)}
                  title="Remove file"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </form>
  )
}

export default TodoInput

