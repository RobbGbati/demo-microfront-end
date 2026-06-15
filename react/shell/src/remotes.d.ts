// Déclarations de types pour les modules distants (Module Federation).
// Le code réel est chargé au runtime ; ces types permettent à TypeScript de
// connaître la forme des composants exposés par les remotes.

declare module 'mfe_todo_list/TodoList' {
  import type { ComponentType } from 'react';
  import type { Todo } from './types';
  const TodoList: ComponentType<{
    todos: Todo[];
    onToggle: (id: number) => void;
    onRemove: (id: number) => void;
  }>;
  export default TodoList;
}

declare module 'mfe_todo_form/TodoForm' {
  import type { ComponentType } from 'react';
  const TodoForm: ComponentType<{ onAdd: (text: string) => void }>;
  export default TodoForm;
}
