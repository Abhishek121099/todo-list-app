import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const menuRef = useRef(null)

  const isActive = (path) => {
    return location.pathname === path
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // Close dropdown when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <nav className="navigation" ref={menuRef}>
      <button className="menu-button" onClick={toggleMenu} aria-label="Menu">
        <span className="menu-icon">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
      {isOpen && (
        <div className="dropdown-menu">
          <Link 
            to="/" 
            className={`dropdown-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/saved" 
            className={`dropdown-link ${isActive('/saved') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Saved Items
          </Link>
          <Link 
            to="/history" 
            className={`dropdown-link ${isActive('/history') ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            History
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navigation

