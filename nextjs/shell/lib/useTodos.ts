'use client';

import { useEffect, useState } from 'react';
import { readTodos, TODOS_CHANGED, type Todo } from './todoStorage';

/**
 * Hook qui lit les todos partagés (localStorage) et reste synchronisé :
 * - event 'storage' : changements venant d'une AUTRE zone/onglet,
 * - event TODOS_CHANGED : changements de l'onglet COURANT.
 */
export function useTodos(): Todo[] {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const sync = () => setTodos(readTodos());
    sync(); // lecture initiale (côté client uniquement -> évite le mismatch SSR)
    window.addEventListener('storage', sync);
    window.addEventListener(TODOS_CHANGED, sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener(TODOS_CHANGED, sync);
    };
  }, []);

  return todos;
}
