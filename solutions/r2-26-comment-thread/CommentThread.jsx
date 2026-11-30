import { useState } from 'react';

const oldestFirst = (list) => [...list].sort((a, b) => a.createdAt.localeCompare(b.createdAt));

function Comment({ comment, expanded, toggle }) {
  const replies = comment.replies ?? [];
  const open = expanded.has(comment.id);
  return (
    <li>
      <strong>{comment.author}</strong> {comment.text}{' '}
      {replies.length > 0 && (
        <button aria-expanded={open ? 'true' : 'false'} onClick={() => toggle(comment.id)}>
          {open ? 'Hide replies' : `Show ${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}`}
        </button>
      )}
      {open && (
        <ul>
          {oldestFirst(replies).map((reply) => (
            <Comment key={reply.id} comment={reply} expanded={expanded} toggle={toggle} />
          ))}
        </ul>
      )}
    </li>
  );
}

export default function CommentThread({ comments }) {
  // Kept at the root, so collapsing a parent doesn't forget what's open below it.
  const [expanded, setExpanded] = useState(() => new Set());
  const toggle = (id) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ul aria-label="Comments">
      {oldestFirst(comments).map((c) => (
        <Comment key={c.id} comment={c} expanded={expanded} toggle={toggle} />
      ))}
    </ul>
  );
}
