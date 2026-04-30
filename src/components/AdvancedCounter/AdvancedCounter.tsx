import { useState, useEffect } from 'react';
import CounterControls from './CounterControls.tsx';
import CounterHistory from './CounterHistory.tsx';
import './AdvancedCounter.css';

const AdvancedCounter = () => {
  // 1. State Management
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem('counterData');
    return saved ? JSON.parse(saved).count : 0;
  });
  
  const [history, setHistory] = useState<number[]>(() => {
    const saved = localStorage.getItem('counterData');
    return saved ? JSON.parse(saved).history : [0];
  });

  const [step, setStep] = useState<number>(1);
  const [saveMessage, setSaveMessage] = useState<string>('');

  // 2. Logic Handlers
  const handleStateChange = (newCount: number) => {
    setCount(newCount);
    setHistory((prev) => [...prev, newCount]);
  };

  const increment = () => handleStateChange(count + step);
  const decrement = () => handleStateChange(count - step);
  
  const reset = () => {
    setCount(0);
    setHistory([0]);
    setStep(1);
  };

  // 3. Effects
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        setCount((prev) => {
          const newCount = prev + step;
          setHistory((h) => [...h, newCount]);
          return newCount;
        });
      } else if (e.key === 'ArrowDown') {
        setCount((prev) => {
          const newCount = prev - step;
          setHistory((h) => [...h, newCount]);
          return newCount;
        });
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [step]);

  // 4. Render Layout
  return (
    <div className="counter-container">
      <h3>Counter</h3>
      <h1>Current Count: <span>{count}</span></h1>
      
      <CounterControls 
        step={step}
        setStep={setStep}
        increment={increment}
        decrement={decrement}
        reset={reset}
      />

      <div className="save-status">
        {saveMessage}
      </div>

      <CounterHistory history={history} />

      <p className="keyboard-hint">Use ArrowUp to increment and ArrowDown to decrement.</p>
    </div>
  );
};

export default AdvancedCounter;