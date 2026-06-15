import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import TodoList from './TodoList';
import type { Todo } from './types';

/**
 * Mode AUTONOME (http://localhost:5101) : on enveloppe le composant exposé
 * avec un état local de démonstration. En intégration, c'est le shell qui
 * fournit `todos` / `onToggle` / `onRemove`.
 */
function Standalone() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Tâche locale (remote autonome)', done: false },
  ]);
  const toggle = (id: number) =>
    setTodos((l) => l.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id: number) => setTodos((l) => l.filter((t) => t.id !== id));

  return (
    <div style={{ maxWidth: 520, margin: '2rem auto', padding: '0 1rem' }}>
      <h1>
        mfe-todo-list <small style={{ color: '#9ca3af' }}>(autonome · 5101)</small>
      </h1>
      <TodoList todos={todos} onToggle={toggle} onRemove={remove} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Standalone />
  </React.StrictMode>,
);
