import React from 'react'
import { useNavigate } from 'react-router-dom'
import './ContentFeedScreen.css'

// Mock content data based on mood
const getContentForMood = (mood) => {
  const contentMap = {
    'Anxious': [
      { type: 'audio', title: 'Finding calm in uncertainty', duration: '2 min', icon: '🎧' },
      { type: 'quote', title: 'Peace is not the absence of chaos, but the presence of stillness within', icon: '🖼️' },
      { type: 'video', title: 'A gentle reminder about acceptance', duration: '3 min', icon: '🎥' }
    ],
    'Overthinking': [
      { type: 'audio', title: 'Letting thoughts pass like clouds', duration: '2 min', icon: '🎧' },
      { type: 'quote', title: 'The mind that questions itself finds its own silence', icon: '🖼️' },
      { type: 'mantra', title: 'Om Shanti - Peace mantra', duration: '5 min', icon: '🎶' }
    ],
    'Heavy': [
      { type: 'audio', title: 'Lightening the heart', duration: '3 min', icon: '🎧' },
      { type: 'quote', title: 'Even the heaviest burden becomes lighter when shared with compassion', icon: '🖼️' },
      { type: 'video', title: 'On carrying and releasing', duration: '2 min', icon: '🎥' }
    ],
    'Restless': [
      { type: 'mantra', title: 'Calming mantra for restlessness', duration: '4 min', icon: '🎶' },
      { type: 'audio', title: 'Finding stillness in movement', duration: '2 min', icon: '🎧' },
      { type: 'quote', title: 'Rest comes not from stopping, but from finding your center', icon: '🖼️' }
    ],
    'Seeking clarity': [
      { type: 'video', title: 'On seeing clearly', duration: '3 min', icon: '🎥' },
      { type: 'quote', title: 'Clarity emerges when the mind stops trying to know', icon: '🖼️' },
      { type: 'audio', title: 'Reflection on inner wisdom', duration: '2 min', icon: '🎧' }
    ],
    'Calm': [
      { type: 'quote', title: 'In this moment, all is well', icon: '🖼️' },
      { type: 'mantra', title: 'Gratitude mantra', duration: '5 min', icon: '🎶' },
      { type: 'audio', title: 'Deepening your peace', duration: '3 min', icon: '🎧' }
    ],
    'Grateful': [
      { type: 'quote', title: 'Gratitude transforms what we have into enough', icon: '🖼️' },
      { type: 'audio', title: 'A reflection on gratitude', duration: '2 min', icon: '🎧' },
      { type: 'video', title: 'The practice of thankfulness', duration: '3 min', icon: '🎥' }
    ]
  }
  return contentMap[mood] || contentMap['Calm']
}

function ContentFeedScreen({ mood }) {
  const navigate = useNavigate()
  const content = getContentForMood(mood)

  return (
    <div className="content-screen">
      <div className="content-container">
        <p className="content-header">For when you feel {mood?.toLowerCase() || 'calm'}</p>
        
        <div className="content-feed">
          {content.map((item, index) => (
            <div key={index} className="content-card">
              <div className="content-icon">{item.icon}</div>
              <div className="content-info">
                <h3 className="content-title">{item.title}</h3>
                {item.duration && (
                  <p className="content-duration">{item.duration}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="content-actions">
          <button 
            className="btn-ask-gurudev"
            onClick={() => navigate('/ask')}
          >
            Ask Gurudev
          </button>
        </div>
      </div>
    </div>
  )
}

export default ContentFeedScreen


