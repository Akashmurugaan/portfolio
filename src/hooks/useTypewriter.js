import { useState, useEffect, useRef } from 'react';

export function useTypewriter(lines, { speed = 28, startDelay = 0, enabled = true } = {}) {
  const [displayed, setDisplayed] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [done, setDone] = useState(false);
  const timerRef = useRef(null);

  // Reset whenever enabled changes (both true→false and false→true)
  useEffect(() => {
    clearTimeout(timerRef.current);
    setDisplayed([]);
    setCurrentLine(0);
    setCurrentChar(0);
    setDone(false);
  }, [enabled]);

  useEffect(() => {
    if (!enabled || done) return;
    if (currentLine >= lines.length) { setDone(true); return; }

    const line = lines[currentLine];
    const delay = currentLine === 0 && currentChar === 0 ? startDelay : speed;

    timerRef.current = setTimeout(() => {
      if (currentChar < line.length) {
        setDisplayed(prev => {
          const next = [...prev];
          next[currentLine] = (next[currentLine] || '') + line[currentChar];
          return next;
        });
        setCurrentChar(c => c + 1);
      } else {
        setCurrentLine(l => l + 1);
        setCurrentChar(0);
      }
    }, delay);

    return () => clearTimeout(timerRef.current);
  }, [enabled, currentLine, currentChar, lines, speed, startDelay, done]);

  return { displayed, done };
}
