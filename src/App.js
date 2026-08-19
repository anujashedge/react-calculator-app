import React, { useState } from 'react';
import './App.css';

function App() {
  const [expression, setExpression] = useState('');

  const handleInput = (value) => {
    if (value === 'C') {
      setExpression('');
    } else if (value === 'Backspace') {
      setExpression((prev) => prev.slice(0, -1));
    } else if (value === '=') {
      setExpression((prev) => calculate(prev));
    } else {
      setExpression((prev) => prev + value);
    }
  };

  const calculate = (expr) => {
    try {
      if (!/^[0-9+\-*/.]+$/.test(expr)) {
        return 'Error';
      }
      // eslint-disable-next-line no-new-func
      const result = Function('"use strict"; return (' + expr + ')')();

      if (result === Infinity || result === -Infinity) return 'Error';
      if (Number.isNaN(result)) return 'Error';

      return String(Math.round(result * 1e10) / 1e10);
    } catch (e) {
      return 'Error';
    }
  };

  const buttons = [
    { label: 'C', value: 'C', className: 'clear' },
    { label: '÷', value: '/', className: 'operator' },
    { label: '×', value: '*', className: 'operator' },
    { label: '⌫', value: 'Backspace', className: 'operator' },
    { label: '7', value: '7', className: '' },
    { label: '8', value: '8', className: '' },
    { label: '9', value: '9', className: '' },
    { label: '−', value: '-', className: 'operator' },
    { label: '4', value: '4', className: '' },
    { label: '5', value: '5', className: '' },
    { label: '6', value: '6', className: '' },
    { label: '+', value: '+', className: 'operator' },
    { label: '1', value: '1', className: '' },
    { label: '2', value: '2', className: '' },
    { label: '3', value: '3', className: '' },
    { label: '=', value: '=', className: 'equals' },
    { label: '0', value: '0', className: 'zero' },
    { label: '.', value: '.', className: '' },
  ];

  return (
    <div className="App">
      <div className="calculator">
        <input type="text" id="display" value={expression} disabled />
        <div className="buttons">
          {buttons.map((btn) => (
            <button
              key={btn.label}
              className={`btn ${btn.className}`}
              onClick={() => handleInput(btn.value)}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;