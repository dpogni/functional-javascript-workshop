import { useState } from 'react';

// PR #893 · "Survey builder"
// Review this code: add a `// REVIEW:` comment for each problem, then fix it.

export default function SurveyBuilder({ initialQuestions }) {
  const [title, setTitle] = useState('Untitled survey');
  const [questions, setQuestions] = useState(initialQuestions);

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

  const moveUp = (index) =>
    setQuestions((prev) => {
      if (index === 0) return prev;
      const next = [...prev];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  const remove = (index) => setQuestions((prev) => prev.filter((_, i) => i !== index));

  return (
    <section>
      <label>
        Survey title <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <ol>
        {questions.map((question, index) => (
          <QuestionRow key={index} question={question} onMoveUp={() => moveUp(index)} onRemove={() => remove(index)} />
        ))}
      </ol>
    </section>
  );
}
