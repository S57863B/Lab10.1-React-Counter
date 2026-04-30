import { useEffect } from 'react';

export const useKeyboardControls = (
  step: number, 
  count: number, 
  updateCountAndHistory: (newCount: number) => void
) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        updateCountAndHistory(count + step);
      } else if (e.key === 'ArrowDown') {
        updateCountAndHistory(count - step);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [step, count, updateCountAndHistory]); 
};