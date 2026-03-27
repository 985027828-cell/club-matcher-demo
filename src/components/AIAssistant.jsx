import { useState } from 'react'
import { answerQuestion } from '../utils/ai'

const defaultQuestions = [
  '这个社团忙不忙？',
  '适合零基础吗？',
  '我比较内向，适合吗？',
  '我应该报几个社团？',
]

export default function AIAssistant({ clubs }) {
  const [selectedClub, setSelectedClub] = useState(clubs[0])
  const [answer, setAnswer] = useState('')
  const [activeQ, setActiveQ] = useState('')
  const [thinking, setThinking] = useState(false)

  const handleAsk = (q) => {
    setActiveQ(q)
    setAnswer('')
    setThinking(true)
    setTimeout(() => {
      setAnswer(answerQuestion(q, selectedClub))
      setThinking(false)
    }, 1000)
  }

  return (
    <div className="ai-assistant">
      <div className="ai-assistant-header">
        <span className="ai-avatar">🤖</span>
        <div>
          <h3>AI 社团顾问</h3>
          <p>有疑问？问我就对了</p>
        </div>
      </div>

      <div className="ai-club-select">
        <label>关于哪个社团的问题：</label>
        <div className="ai-club-chips">
          {clubs.map(c => (
            <button
              key={c.id}
              className={`chip ${selectedClub?.id === c.id ? 'chip-active' : ''}`}
              onClick={() => { setSelectedClub(c); setAnswer(''); setActiveQ('') }}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="ai-questions">
        {defaultQuestions.map(q => (
          <button key={q} className={`ai-q-btn ${activeQ === q ? 'ai-q-active' : ''}`} onClick={() => handleAsk(q)}>
            {q}
          </button>
        ))}
      </div>

      {(thinking || answer) && (
        <div className="ai-answer-box">
          <span className="ai-avatar-sm">🤖</span>
          <div className="ai-answer-content">
            {thinking ? (
              <span className="ai-thinking">AI 正在思考<span className="dots">...</span></span>
            ) : (
              <p>{answer}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
