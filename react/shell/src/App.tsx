import { lazy, Suspense, useCallback, useState } from "react";
import type { Todo } from "./types";
import "./App.css";

// ─────────────────────────────────────────────────────────────────────────────
// Le SHELL importe les composants distants au runtime via Module Federation.
// `import('mfe_todo_list/TodoList')` ne charge pas un fichier local : il va
// chercher le module dans le remoteEntry.js servi par le remote (port 5101).
// ─────────────────────────────────────────────────────────────────────────────
const TodoList = lazy(() => import("mfe_todo_list/TodoList"));
const TodoForm = lazy(() => import("mfe_todo_form/TodoForm"));

export default function App() {
  // L'état vit dans le HOST. Il est partagé avec les deux micro-frontends via
  // des props : le form le modifie (onAdd), la liste le lit (todos). C'est le
  // pattern « lifting state up » appliqué aux micro-frontends.
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Comprendre les micro-frontends", done: true },
    { id: 2, text: "Tester Module Federation (Vite)", done: false },
  ]);

  const addTodo = useCallback((text: string) => {
    const value = text.trim();
    if (!value) return;
    setTodos((list) => [...list, { id: Date.now(), text: value, done: false }]);
  }, []);

  const toggleTodo = useCallback((id: number) => {
    setTodos((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }, []);

  const removeTodo = useCallback((id: number) => {
    setTodos((list) => list.filter((t) => t.id !== id));
  }, []);

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="shell">
      <header className="shell-header">
        <h1>Micro-Frontend Todo</h1>
        <p className="subtitle">React · Module Federation (Vite) — shell (host) sur le port 5100</p>
        <p className="counter">
          Tâches restantes : <strong>{remaining}</strong>
        </p>
      </header>

      <section className="panel">
        <h2>
          mfe-todo-form <small>remote · port 5102</small>
        </h2>
        <Suspense fallback={<p className="loading">Chargement du remote…</p>}>
          <TodoForm onAdd={addTodo} />
        </Suspense>
      </section>

      <section className="panel">
        <h2>
          mfe-todo-list <small>remote · port 5101</small>
        </h2>
        <Suspense fallback={<p className="loading">Chargement du remote…</p>}>
          <TodoList todos={todos} onToggle={toggleTodo} onRemove={removeTodo} />
        </Suspense>
      </section>
    </main>
  );
}
