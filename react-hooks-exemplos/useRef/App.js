import { useRef } from 'react';

export default function App() {
  const inputRef = useRef();

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Digite algo..." />
      <button onClick={focusInput}>Focar no input</button>
    </div>
  );
}
