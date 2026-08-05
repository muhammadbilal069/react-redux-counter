import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useRef, useState } from 'react';
import { increment, decrement, reset } from './counterSlice';

function Counter() {
 
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const [isPulsing, setIsPulsing] = useState(false);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setIsPulsing(true);
    const timeout = setTimeout(() => setIsPulsing(false), 250);
    return () => clearTimeout(timeout);
  }, [count]);

  const valueTone =
    count > 0 ? 'is-positive' : count < 0 ? 'is-negative' : 'is-zero';

  return (
    <div className="counter-card">
      <div className="counter-card__eyebrow">Live count</div>

      <div className={`counter-display ${valueTone} ${isPulsing ? 'is-pulsing' : ''}`}>
        <span className="counter-display__value">{count}</span>
      </div>

      <div className="counter-actions">
        <button
          type="button"
          className="btn btn--decrement"
          onClick={() => dispatch(decrement())}
          aria-label="Decrement counter"
        >
          <svg viewBox="0 0 24 24" className="btn__icon" aria-hidden="true">
            <path d="M5 12h14" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          Decrement
        </button>

        <button
          type="button"
          className="btn btn--reset"
          onClick={() => dispatch(reset())}
          aria-label="Reset counter"
        >
          <svg viewBox="0 0 24 24" className="btn__icon" aria-hidden="true">
            <path
              d="M4 4v6h6M20 20v-6h-6M4.5 15a8 8 0 0 0 14.4 3M19.5 9a8 8 0 0 0-14.4-3"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
          Reset
        </button>

        <button
          type="button"
          className="btn btn--increment"
          onClick={() => dispatch(increment())}
          aria-label="Increment counter"
        >
          <svg viewBox="0 0 24 24" className="btn__icon" aria-hidden="true">
            <path d="M12 5v14M5 12h14" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          Increment
        </button>
      </div>
    </div>
  );
}

export default Counter;
