import React, { useState, useEffect } from 'react'

function Notification({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000)
    return () => clearTimeout(timer)
  }, [onClose])

  if (!message) return null

  return (
    <div className="glass" style={{
      position: 'fixed', 
      bottom: '2rem', 
      right: '2rem', 
      padding: '1rem 2rem', 
      borderLeft: `4px solid ${type === 'success' ? 'var(--accent)' : 'var(--primary)'}`,
      zIndex: 1000,
      animation: 'slideIn 0.3s ease'
    }}>
      {message}
    </div>
  )
}

export default Notification
