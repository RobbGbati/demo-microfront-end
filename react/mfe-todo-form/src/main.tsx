import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import TodoForm from './TodoForm';

/**
 * Mode AUTONOME (http://localhost:5102) : on enveloppe le composant exposé
 * avec un compteur local. En intégration, c'est le shell qui fournit `onAdd`.
 */
function Standalone() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ maxWidth: 520, margin: '2rem auto', padding: '0 1rem' }}>
      <h1>
        mfe-todo-form <small style={{ color: '#9ca3af' }}>(autonome · 5102)</small>
      </h1>
      <TodoForm onAdd={() => setCount((c) => c + 1)} />
      <p style={{ color: '#6b7280' }}>Tâches ajoutées (local) : {count}</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Standalone />
  </React.StrictMode>,
);
