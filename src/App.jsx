import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import WelcomeScreen from './screens/WelcomeScreen'
import MoodSelectionScreen from './screens/MoodSelectionScreen'
import ContentFeedScreen from './screens/ContentFeedScreen'
import AskGurudevScreen from './screens/AskGurudevScreen'
import GurudevAnswerScreen from './screens/GurudevAnswerScreen'
import './App.css'

function App() {
  const [selectedMood, setSelectedMood] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(null)

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<WelcomeScreen />} />
          <Route 
            path="/mood" 
            element={<MoodSelectionScreen onMoodSelect={setSelectedMood} />} 
          />
          <Route 
            path="/content" 
            element={<ContentFeedScreen mood={selectedMood} />} 
          />
          <Route 
            path="/ask" 
            element={<AskGurudevScreen onQuestionSelect={setCurrentQuestion} />} 
          />
          <Route 
            path="/answer" 
            element={<GurudevAnswerScreen question={currentQuestion} />} 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App


