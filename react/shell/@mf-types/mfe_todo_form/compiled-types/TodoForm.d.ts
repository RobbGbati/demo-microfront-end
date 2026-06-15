import './TodoForm.css';
interface Props {
    onAdd: (text: string) => void;
}
/**
 * Composant EXPOSÉ (voir vite.config.ts -> exposes './TodoForm').
 * Il ne connaît pas l'état global : il remonte juste le texte via onAdd,
 * fourni par le host (qui détient l'état partagé).
 */
export default function TodoForm({ onAdd }: Props): import("react").JSX.Element;
export {};
