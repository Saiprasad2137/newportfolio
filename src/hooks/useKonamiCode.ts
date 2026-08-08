import { useEffect } from 'react';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'b', 'a'
];

export function useKonamiCode(onSuccess: () => void) {
  useEffect(() => {
    let sequence: string[] = [];

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      sequence = [...sequence, key].slice(-KONAMI_CODE.length);
      
      const match = sequence.every((val, idx) => {
        const expected = KONAMI_CODE[idx].length === 1 ? KONAMI_CODE[idx].toLowerCase() : KONAMI_CODE[idx];
        return val === expected;
      });

      if (match && sequence.length === KONAMI_CODE.length) {
        onSuccess();
        sequence = [];
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSuccess]);
}
