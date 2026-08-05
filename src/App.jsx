import Counter from './features/counter/Counter';

function App() {
  return (
    <div className="page">
      <div className="page__glow page__glow--one" aria-hidden="true"></div>
      <div className="page__glow page__glow--two" aria-hidden="true"></div>

      <main className="page__content">
        <header className="page__header">
          <h1 className="page__title">React Redux Counter</h1>
          <p className="page__subtitle">State Management using Redux Toolkit</p>
        </header>

        <Counter />
      </main>
    </div>
  );
}

export default App;
