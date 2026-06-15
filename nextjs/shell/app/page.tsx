'use client';

import { useTodos } from '@/lib/useTodos';

// Navigation INTER-ZONES : on utilise <a> (navigation "dure", full page load),
// car la cible appartient à une autre app Next.js. <Link> ne fait du soft
// navigation qu'à l'intérieur d'une même zone.
function Nav() {
  return (
    <nav className="nav">
      <a href="/">Accueil</a>
      <a href="/todos">Liste (zone)</a>
      <a href="/add">Ajouter (zone)</a>
    </nav>
  );
}

export default function Home() {
  const todos = useTodos();
  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="container">
      <header className="zone-header">
        <h1>🧩 Micro-Frontend Todo</h1>
        <p className="subtitle">Next.js · Multi-Zones — shell sur le port 3000</p>
      </header>

      <Nav />

      <div className="panel">
        <p>
          Cette page est servie par le <strong>shell</strong>. Les sections{' '}
          <code>/todos</code> et <code>/add</code> sont des <strong>apps Next.js
          séparées</strong> (zones) intégrées via <code>rewrites</code>.
        </p>
        <p className="counter">
          Tâches restantes (lues depuis le localStorage partagé) :{' '}
          <strong>{remaining}</strong> / {todos.length}
        </p>
        <p className="subtitle">
          Ajoutez une tâche dans la zone « Ajouter », puis revenez ici ou allez sur
          « Liste » : l'état est partagé via <code>localStorage</code> (même origine).
        </p>
      </div>
    </main>
  );
}
