import { useState } from 'react';
import './TodoForm.css';

interface Props {
  onAdd: (text: string) => void;
}

/**
 * Composant EXPOSÉ (voir vite.config.ts -> exposes './TodoForm').
 * Il ne connaît pas l'état global : il remonte juste le texte via onAdd,
 * fourni par le host (qui détient l'état partagé).
 */
export default function TodoForm({ onAdd }: Props) {
  const [text, setText] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(text);
    setText('');
  };

  return (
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
  );
}
