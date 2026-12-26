import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function SetCreator({ onBack, onCreated }) {
  const { user, addSet } = useAuth();
  const [title, setTitle] = useState('');
  const [coverEmoji, setCoverEmoji] = useState('📝');
  const [questions, setQuestions] = useState([
    { question: '', answers: ['', '', '', ''], correct: 0 }
  ]);

  const addQuestion = () => {
    setQuestions((prev) => [...prev, { question: '', answers: ['', '', '', ''], correct: 0 }]);
  };

  const updateQuestionText = (idx, text) => {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, question: text } : q)));
  };

  const updateAnswerText = (qIdx, aIdx, text) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === qIdx ? { ...q, answers: q.answers.map((a, j) => (j === aIdx ? text : a)) } : q
      )
    );
  };

  const setCorrectAnswer = (qIdx, aIdx) => {
    setQuestions((prev) => prev.map((q, i) => (i === qIdx ? { ...q, correct: aIdx } : q)));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('Please enter a set title!');
      return;
    }
    const validQuestions = questions
      .filter((q) => q.question.trim() && q.answers.some((a) => a.trim()))
      .map((q, i) => ({
        id: `custom-q-${i}`,
        question: q.question.trim(),
        answers: q.answers.map((a, j) => a.trim() || `Option ${j + 1}`),
        correct: q.correct,
        timeLimit: 20,
      }));

    if (validQuestions.length === 0) {
      alert('Please add at least one complete question!');
      return;
    }

    const newSet = {
      id: `set-${Date.now()}`,
      title: title.trim(),
      author: user?.username || 'Player',
      plays: 0,
      coverEmoji,
      color: '#6C5CE7',
      questions: validQuestions,
    };

    addSet(newSet);
    onCreated(newSet);
  };

  return (
    <div className="creator-page">
      <header className="creator-header">
        <button className="btn-back-light" onClick={onBack}>← Cancel</button>
        <h2>Create a Question Set</h2>
        <button className="btn-primary-solid" onClick={handleSave}>💾 Save Set</button>
      </header>

      <form className="creator-form" onSubmit={handleSave}>
        <div className="creator-meta-card">
          <div className="form-group">
            <label>Set Title</label>
            <input
              type="text"
              placeholder="e.g. Uzbek History Quiz"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Cover Emoji</label>
            <select value={coverEmoji} onChange={(e) => setCoverEmoji(e.target.value)}>
              <option value="📝">📝 Quiz</option>
              <option value="🧮">🧮 Math</option>
              <option value="🌍">🌍 Geography</option>
              <option value="🔬">🔬 Science</option>
              <option value="💻">💻 Tech</option>
              <option value="🏆">🏆 Trivia</option>
            </select>
          </div>
        </div>

        {questions.map((q, qIdx) => (
          <div key={qIdx} className="creator-q-card">
            <h3>Question {qIdx + 1}</h3>
            <input
              type="text"
              className="q-text-input"
              placeholder="Enter your question..."
              value={q.question}
              onChange={(e) => updateQuestionText(qIdx, e.target.value)}
            />
            <div className="creator-answers-grid">
              {q.answers.map((ans, aIdx) => (
                <div key={aIdx} className={`creator-ans-item ${q.correct === aIdx ? 'is-correct' : ''}`}>
                  <input
                    type="radio"
                    name={`correct-${qIdx}`}
                    checked={q.correct === aIdx}
                    onChange={() => setCorrectAnswer(qIdx, aIdx)}
                    title="Mark as correct answer"
                  />
                  <input
                    type="text"
                    placeholder={`Answer ${aIdx + 1}`}
                    value={ans}
                    onChange={(e) => updateAnswerText(qIdx, aIdx, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        <button type="button" className="btn-add-q" onClick={addQuestion}>
          ➕ Add Another Question
        </button>
      </form>
    </div>
  );
}
