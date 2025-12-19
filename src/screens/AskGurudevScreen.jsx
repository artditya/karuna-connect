import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AskGurudevScreen.css'

const preloadedQuestions = [
  'Why do I overthink so much?',
  'How do I let go of hurt?',
  'What is my purpose?',
  'Why does my mind feel restless?',
  'How do I find peace?'
]

function AskGurudevScreen({ onQuestionSelect }) {
  const navigate = useNavigate()
  const [question, setQuestion] = useState('')

  const handleQuestionSelect = (selectedQuestion) => {
    onQuestionSelect(selectedQuestion)
    navigate('/answer')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (question.trim()) {
      onQuestionSelect(question.trim())
      navigate('/answer')
    }
  }

  return (
    <div className="ask-screen">
      <div className="ask-container">
        <p className="ask-header">Ask what's on your heart.</p>
        
        <div className="preloaded-questions">
          {preloadedQuestions.map((q, index) => (
            <button
              key={index}
              className="question-card"
              onClick={() => handleQuestionSelect(q)}
            >
              {q}
            </button>
          ))}
        </div>

        <form className="question-form" onSubmit={handleSubmit}>
          <textarea
            className="question-input"
            placeholder="Type your question gently…"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows="4"
          />
          <button 
            type="submit"
            className="btn-submit-question"
            disabled={!question.trim()}
          >
            Ask
          </button>
        </form>
      </div>
    </div>
  )
}

export default AskGurudevScreen


