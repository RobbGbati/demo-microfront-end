'use client';

import { useEffect, useState } from 'react';
import { readTodos, TODOS_CHANGED, type Todo } from './todoStorage';

/** Voir explication dans la zone "liste" / le README. */
export function useTodos(): Todo[] {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const sync = () => setTodos(readTodos());
    sync();
    window.addEventListener('storage', sync);
    window.addEventListener(TODOS_CHANGED, sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(TODOS_CHANGED, sync);
    };
  }, []);

  return todos;
}
