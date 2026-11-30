import { useEffect, useRef, useState } from 'react';

export default function EditableTitle({ initialTitle, onSave }) {
  const [title, setTitle] = useState(initialTitle);
  const [draft, setDraft] = useState(initialTitle);
  const [editing, setEditing] = useState(false);
  const inputRef = useRef(null);
  const renameRef = useRef(null);
  const wasEditing = useRef(false);

  // The input only exists after the render that sets editing, so focus it here.
  useEffect(() => {
    if (editing) {
      inputRef.current.focus();
      inputRef.current.select();
    } else if (wasEditing.current) {
      renameRef.current.focus();
    }
    wasEditing.current = editing;
  }, [editing]);

  const start = () => {
    setDraft(title);
    setEditing(true);
  };

  const finish = (save) => {
    const next = draft.trim();
    if (save && next) {
      setTitle(next);
      onSave?.(next);
    }
    setEditing(false);
  };

  if (editing) {
    return (
      <div>
        <label htmlFor="title">Title</label>{' '}
        <input
          id="title"
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            // preventDefault: focus moves to Rename during this keypress, and
            // without it the same Enter would "click" Rename and reopen the editor.
            if (e.key === 'Enter') {
              e.preventDefault();
              finish(true);
            }
            if (e.key === 'Escape') {
              e.preventDefault();
              finish(false);
            }
          }}
        />
      </div>
    );
  }

  return (
    <div>
      <h2>{title}</h2>
      <button ref={renameRef} onClick={start}>
        Rename
      </button>
    </div>
  );
}
