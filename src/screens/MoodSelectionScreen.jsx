import React from 'react'
import { useNavigate } from 'react-router-dom'
import './MoodSelectionScreen.css'

const moods = [
  'Anxious',
  'Overthinking',
  'Heavy',
  'Restless',
  'Seeking clarity',
  'Calm',
  'Grateful'
]

function MoodSelectionScreen({ onMoodSelect }) {
  const navigate = useNavigate()

  const handleMoodSelect = (mood) => {
    onMoodSelect(mood)
    navigate('/content')
  }

  return (
    <div className="mood-screen">
      <div className="mood-container">
        <h2 className="mood-title">How are you feeling right now?</h2>
        
        <div className="mood-options">
          {moods.map((mood, index) => (
            <button
              key={index}
              className="mood-card"
              onClick={() => handleMoodSelect(mood)}
            >
              {mood}
            </button>
          ))}
        </div>

        <p className="mood-footer">There's no right or wrong feeling.</p>
      </div>
    </div>
  )
}

export default MoodSelectionScreen


