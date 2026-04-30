import { useState, useEffect } from 'react';

export const useCounterData = () => {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem('counterData');
    return saved ? JSON.parse(saved).count : 0;
  });
  
  const [history, setHistory] = useState<number[]>(() => {
    const saved = localStorage.getItem('counterData');
    return saved ? JSON.parse(saved).history : [0];
  });

  const [saveMessage, setSaveMessage] = useState<string>('');

  const updateCountAndHistory = (newCount: number) => {
    setCount(newCount);
    setHistory((prev) => [...prev, newCount]);
  };

  const resetData = () => {
    setCount(0);
    setHistory([0]);
  };

  useEffect(() => {
    const saveTimeout = setTimeout(() => {
      localStorage.setItem('counterData', JSON.stringify({ count, history }));
      setSaveMessage('Changes saved.');
      setTimeout(() => setSaveMessage(''), 2000); 
    }, 500);

    return () => {
      clearTimeout(saveTimeout);
      setSaveMessage('Saving...');
    };
  }, [count, history]);

  return { 
    count, 
    history, 
    saveMessage, 
    updateCountAndHistory, 
    resetData 
  };
};