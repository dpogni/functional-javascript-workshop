import { useRef, useState } from 'react';

const IP = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;

export default function IpInput({ onComplete }) {
  const [octets, setOctets] = useState(['', '', '', '']);
  const refs = useRef([]);
  const focus = (i) => refs.current[i]?.focus();

  const commit = (next) => {
    setOctets(next);
    if (next.every((o) => o !== '')) onComplete?.(next.map(Number).join('.'));
  };

  const handleChange = (i, e) => {
    const digits = e.target.value.replace(/\D/g, '');
    if (digits.length > 3 || Number(digits) > 255) return; // reject: keep the old value
    const next = [...octets];
    next[i] = digits;
    commit(next);
    if (digits.length === 3) focus(i + 1);
  };

  const handleKeyDown = (i, e) => {
    const { selectionStart, value } = e.currentTarget;
    if (e.key === '.') {
      e.preventDefault();
      if (value !== '') focus(i + 1);
    } else if (e.key === 'Backspace' && value === '' && i > 0) {
      e.preventDefault();
      const next = [...octets];
      next[i - 1] = next[i - 1].slice(0, -1);
      setOctets(next);
      focus(i - 1);
    } else if (e.key === 'ArrowLeft' && selectionStart === 0 && i > 0) {
      e.preventDefault();
      focus(i - 1);
    } else if (e.key === 'ArrowRight' && selectionStart === value.length && i < 3) {
      e.preventDefault();
      focus(i + 1);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const match = IP.exec(e.clipboardData.getData('text').trim());
    if (!match) return;
    const next = match.slice(1, 5);
    if (next.some((o) => Number(o) > 255)) return;
    commit(next);
    focus(3);
  };

  return (
    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      {octets.map((octet, i) => (
        <span key={i}>
          <input
            ref={(el) => (refs.current[i] = el)}
            aria-label={`Octet ${i + 1} of 4`}
            inputMode="numeric"
            value={octet}
            onChange={(e) => handleChange(i, e)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            style={{ width: 48, textAlign: 'center' }}
          />
          {i < 3 && ' . '}
        </span>
      ))}
    </div>
  );
}
