import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoStore } from './todo.model';
import { TodoStoreService } from './todo.store';

/**
 * Composant EXPOSÉ par le remote (voir federation.config.js -> './TodoForm').
 * Le shell le charge au runtime et lui injecte SON store via [store].
 * Ajouter ici met à jour l'état partagé -> visible dans mfe-todo-list.
 */
@Component({
  selector: 'app-todo-form',
  imports: [FormsModule],
  template: `
    <form class="todo-form" (ngSubmit)="submit()">
      <input
        [(ngModel)]="text"
        name="text"
        type="text"
        placeholder="Nouvelle tâche…"
        autocomplete="off"
      />
      <button type="submit">Ajouter</button>
    </form>
  `,
  styles: [
    `
      .todo-form { display: flex; gap: 0.5rem; }
      input { flex: 1; padding: 0.5rem 0.75rem; border: 1px solid #d1d5db; border-radius: 8px; font-size: 1rem; }
      button { padding: 0.5rem 1rem; border: none; border-radius: 8px; background: #dd1b6c; color: #fff; cursor: pointer; font-weight: 600; }
      button:hover { background: #b71659; }
    `,
  ],
})
export class TodoForm {
  @Input() store: TodoStore = new TodoStoreService();
  text = '';

  submit(): void {
    this.store.add(this.text);
    this.text = '';
  }
}
