import type { Todo } from './types';
import './TodoList.css';

interface Props {
  todos: Todo[];
  onToggle: (id: number) => void;
  onRemove: (id: number) => void;
}

/**
 * Composant EXPOSÉ (voir vite.config.ts -> exposes './TodoList').
 * Purement présentationnel : l'état et les callbacks viennent du host via props.
 */
export default function TodoList({ todos, onToggle, onRemove }: Props) {
  return (
    <ul className="todo-list">
      {todos.length === 0 && <li className="empty">Aucune tâche pour le moment.</li>}
      {todos.map((todo) => (
        <li key={todo.id} className={todo.done ? 'done' : ''}>
          <label>
            <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
            <span>{todo.text}</span>
          </label>
          <button className="del" onClick={() => onRemove(todo.id)} aria-label="Supprimer">
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}
