import { useState } from 'react';

// PR #893 · "Survey builder" (reviewed and fixed)

// Module level: the same component type on every render, so rows keep their state.
function QuestionRow({ question, onMoveUp, onRemove }) {
  const [showHelp, setShowHelp] = useState(false);
  const [help, setHelp] = useState('');
  return (
    <li>
      {question.text}{' '}
      <button aria-label={`Move ${question.text} up`} onClick={onMoveUp}>
        ↑
      </button>{' '}
      <button aria-label={`Remove ${question.text}`} onClick={onRemove}>
        ×
      </button>{' '}
      {showHelp ? (
        <label>
          Help for {question.text} <input value={help} onChange={(e) => setHelp(e.target.value)} />
        </label>
      ) : (
        <button aria-label={`Add help for ${question.text}`} onClick={() => setShowHelp(true)}>
          Add help
        </button>
      )}
    </li>
  );
}

export default function SurveyBuilder({ initialQuestions }) {
  const [title, setTitle] = useState('Untitled survey');
  const [questions, setQuestions] = useState(initialQuestions);

  const moveUp = (id) =>
    setQuestions((prev) => {
      const index = prev.findIndex((q) => q.id === id);
      if (index <= 0) return prev;
      const next = [...prev];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  const remove = (id) => setQuestions((prev) => prev.filter((q) => q.id !== id));

  return (
    <section>
      <label>
        Survey title <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <ol>
        {questions.map((question) => (
          <QuestionRow
            key={question.id}
            question={question}
            onMoveUp={() => moveUp(question.id)}
            onRemove={() => remove(question.id)}
          />
        ))}
      </ol>
    </section>
  );
}
