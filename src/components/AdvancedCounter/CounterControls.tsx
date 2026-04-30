import type { CounterControlsProps } from '../../types/index.ts';
import './CounterControls.css';

const CounterControls = ({ step, setStep, increment, decrement, reset }: CounterControlsProps) => {
  return (
    <>
      <div className="button-group">
        <button onClick={decrement}>Decrement</button>
        <button onClick={increment}>Increment</button>
        <button className="reset-btn" onClick={reset}>Reset</button>
      </div>

      <div className="step-container">
        <label htmlFor="step">Step Value: </label>
        <input 
          id="step"
          type="number" 
          value={step} 
          onChange={(e) => setStep(Number(e.target.value) || 1)}
          min="1"
        />
      </div>
    </>
  );
};

export default CounterControls;