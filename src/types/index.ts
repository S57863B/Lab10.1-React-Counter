// Shared Types for the Advanced Counter feature

export interface CounterControlsProps {
  step: number;
  setStep: (step: number) => void;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export interface CounterHistoryProps {
  history: number[];
}