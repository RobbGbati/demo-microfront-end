'use client';

import { useState } from 'react';
import { addTodo } from '@/lib/todoStorage';
import { useTodos } from '@/lib/useTodos';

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

export default function AddPage() {
  const [text, setText] = useState('');
  const todos = useTodos();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addTodo(text); // écrit dans le localStorage partagé
    setText('');
  };

  return (
    <main className="container">
      <header className="zone-header">
        <h1>
          ➕ Ajouter une tâche <span className="zone-tag">zone · port 3002</span>
        </h1>
        <p className="subtitle">App Next.js séparée, servie sous /add</p>
      </header>

      <Nav />

      <div className="panel">
        <form className="todo-form" onSubmit={submit}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Nouvelle tâche…"
            autoComplete="off"
          />
          <button type="submit">Ajouter</button>
        </form>
        <p className="subtitle">
          Total dans l'état partagé : <strong>{todos.length}</strong>. Allez sur
          « Liste » pour les voir — l'état traverse les zones via localStorage.
        </p>
      </div>
    </main>
  );
}
