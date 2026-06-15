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
export default function TodoList({ todos, onToggle, onRemove }: Props): import("react").JSX.Element;
export {};
