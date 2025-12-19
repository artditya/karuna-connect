import React from 'react'
import { useNavigate } from 'react-router-dom'
import './WelcomeScreen.css'

function WelcomeScreen() {
  const navigate = useNavigate()

  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        <div className="welcome-spacer"></div>
        
        <div className="welcome-text">
          <h1 className="app-name">Karuna</h1>
          <p className="tagline-primary">A quiet space for your mind and soul.</p>
          <p className="tagline-secondary">Take a breath. You're safe here.</p>
        </div>

        <div className="welcome-actions">
          <button 
            className="btn-begin"
            onClick={() => navigate('/mood')}
          >
            Begin
          </button>
        </div>

        <div className="welcome-spacer"></div>
      </div>
    </div>
  )
}

export default WelcomeScreen


