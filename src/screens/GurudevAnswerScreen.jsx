import React from 'react'
import { useNavigate } from 'react-router-dom'
import './GurudevAnswerScreen.css'

// Mock AI response generator (in production, this would call an API)
const generateAnswer = (question) => {
  const answers = {
    'Why do I overthink so much?': {
      main: `The mind that questions itself is already on the path to stillness. Overthinking arises when we try to solve what cannot be solved by thinking alone.\n\nWhen thoughts circle endlessly, it's the mind's way of seeking control. But true peace comes not from controlling thoughts, but from observing them with gentle awareness.\n\nLet your thoughts be like clouds passing in the sky. You are the sky, vast and unchanging. The clouds come and go, but the sky remains.`,
      reflection: 'In this moment, you are enough, just as you are.'
    },
    'How do I let go of hurt?': {
      main: `Hurt is like holding a hot coal with the intention of throwing it at someone else. The longer you hold it, the more you burn.\n\nLetting go doesn't mean forgetting or denying your pain. It means acknowledging it with compassion, then choosing to release the grip of resentment.\n\nWhen you release what no longer serves you, you make space for what does. The heart that has known hurt can also know deep compassion—first for yourself, then for others.`,
      reflection: 'Forgiveness is a gift you give yourself.'
    },
    'What is my purpose?': {
      main: `Your purpose is not something to find, but something to live. It's not a destination, but a way of being.\n\nIn each moment, your purpose is to be fully present—to show up with kindness, to listen deeply, to serve where you can, to love without condition.\n\nDon't look for your purpose in grand achievements. Find it in the small acts of presence, in the quiet moments of connection, in the gentle care you offer to yourself and others.`,
      reflection: 'Your purpose is written in how you live, not in what you achieve.'
    },
    'Why does my mind feel restless?': {
      main: `Restlessness is the mind's resistance to the present moment. It wants to be somewhere else, doing something else, being someone else.\n\nBut the present moment is the only place where peace exists. When you notice restlessness, don't try to escape it. Sit with it. Breathe into it.\n\nLike a river that flows, your mind will find its natural rhythm when you stop trying to control its current. Let it flow, and in that flow, you'll find stillness.`,
      reflection: 'Stillness is not the absence of movement, but peace within it.'
    },
    'How do I find peace?': {
      main: `Peace is not something you find outside yourself. It's already here, beneath the noise of thoughts and the rush of emotions.\n\nYou don't need to go anywhere or do anything special. Simply pause. Take a breath. Notice this moment, exactly as it is.\n\nPeace is not the absence of difficulty, but the presence of acceptance. When you stop fighting what is, peace naturally arises.`,
      reflection: 'Peace begins with a single breath, a single moment of presence.'
    }
  }

  const defaultAnswer = {
    main: `Thank you for sharing what's in your heart. This question matters, and your willingness to ask it shows courage.\n\nIn moments of uncertainty, remember that you already have within you everything you need. The answers you seek are not found in more thinking, but in the quiet space between thoughts.\n\nTake a moment to breathe. Feel your presence here, now. In this stillness, wisdom speaks.`,
    reflection: 'Trust the quiet voice within.'
  }

  return answers[question] || defaultAnswer
}

function GurudevAnswerScreen({ question }) {
  const navigate = useNavigate()
  const answer = generateAnswer(question)

  const handleListen = () => {
    // In production, this would play audio
    alert('Audio playback would start here')
  }

  const handleSave = () => {
    // In production, this would save to local storage or backend
    alert('Answer saved')
  }

  const handleSilence = () => {
    // Navigate back or show a meditation timer
    navigate('/')
  }

  return (
    <div className="answer-screen">
      <div className="answer-container">
        <div className="answer-content">
          <div className="answer-text">
            {answer.main.split('\n\n').map((paragraph, index) => (
              <p key={index} className="answer-paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          {answer.reflection && (
            <div className="answer-reflection">
              <p className="reflection-text">{answer.reflection}</p>
            </div>
          )}
        </div>

        <div className="answer-actions">
          <button 
            className="btn-listen"
            onClick={handleListen}
          >
            🎧 Listen in Gurudev's voice
          </button>

          <div className="secondary-actions">
            <button 
              className="btn-secondary-action"
              onClick={handleSave}
            >
              Save this
            </button>
            <button 
              className="btn-secondary-action"
              onClick={handleSilence}
            >
              Sit in silence
            </button>
          </div>
        </div>

        <p className="answer-footer">Take what resonates. Leave the rest.</p>
      </div>
    </div>
  )
}

export default GurudevAnswerScreen


