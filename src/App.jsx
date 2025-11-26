import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { TodoProvider } from './context/TodoContext'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import SavedItems from './pages/SavedItems'
import History from './pages/History'
import './App.css'

function App() {
  return (
    <ErrorBoundary>
      <TodoProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/saved" element={<SavedItems />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </Router>
      </TodoProvider>
    </ErrorBoundary>
  )
}

export default App
