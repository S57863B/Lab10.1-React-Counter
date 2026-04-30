import type { CounterHistoryProps } from '../../types/index.ts';
import './CounterHistory.css';

const CounterHistory = ({ history }: CounterHistoryProps) => {
  if (history.length === 0) return null;

  return (
    <div className="history-container">
      <p>Count History:</p>
      <hr/>
      <ul>
        {history.map((val, index) => (
          <li key={index}>{val}</li>
        ))}
      </ul>
    </div>
  );
};

export default CounterHistory;