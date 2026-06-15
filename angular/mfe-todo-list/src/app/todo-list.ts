import { Component, Input } from '@angular/core';
import { TodoStore } from './todo.model';
import { TodoStoreService } from './todo.store';

/**
 * Composant EXPOSÉ par le remote (voir federation.config.js -> './TodoList').
 * Le shell le charge au runtime et lui injecte SON store via [store].
 * Repli sur un store local si aucun n'est fourni (mode autonome).
 */
@Component({
  selector: 'app-todo-list',
  template: `
    <ul class="todo-list">
      @for (todo of store.todos(); track todo.id) {
        <li [class.done]="todo.done">
          <label>
            <input type="checkbox" [checked]="todo.done" (change)="store.toggle(todo.id)" />
            <span>{{ todo.text }}</span>
          </label>
          <button class="del" (click)="store.remove(todo.id)" aria-label="Supprimer">✕</button>
        </li>
      } @empty {
        <li class="empty">Aucune tâche pour le moment.</li>
      }
    </ul>
  `,
  styles: [
    `
      .todo-list { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.5rem; }
      li { display: flex; align-items: center; justify-content: space-between;
           padding: 0.5rem 0.75rem; border: 1px solid #e5e7eb; border-radius: 8px; }
      li.done span { text-decoration: line-through; color: #9ca3af; }
      label { display: flex; align-items: center; gap: 0.5rem; cursor: pointer; }
      .del { border: none; background: transparent; color: #ef4444; cursor: pointer; font-size: 1rem; }
      .empty { justify-content: center; color: #9ca3af; font-style: italic; }
    `,
  ],
})
export class TodoList {
  @Input() store: TodoStore = new TodoStoreService();
}
