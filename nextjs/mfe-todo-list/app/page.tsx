'use client';

import { useTodos } from '@/lib/useTodos';
import { removeTodo, toggleTodo } from '@/lib/todoStorage';

// Navigation inter-zones via <a> (full page load) — voir shell.
function Nav() {
  return (
    <nav className="nav">
      <a href="/">Accueil</a>
      <a href="/todos">Liste (zone)</a>
      <a href="/add">Ajouter (zone)</a>
    </nav>
  );
}

export default function TodosPage() {
  const todos = useTodos();

  return (
    <main className="container">
      <header className="zone-header">
        <h1>
          📋 Liste des tâches <span className="zone-tag">zone · port 3001</span>
        </h1>
        <p className="subtitle">App Next.js séparée, servie sous /todos</p>
      </header>

      <Nav />

      <div className="panel">
        <ul className="todo-list">
          {todos.length === 0 && <li className="empty">Aucune tâche pour le moment.</li>}
          {todos.map((todo) => (
            <li key={todo.id} className={todo.done ? 'done' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
              </label>
              <button
                className="del"
                onClick={() => removeTodo(todo.id)}
                aria-label="Supprimer"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
