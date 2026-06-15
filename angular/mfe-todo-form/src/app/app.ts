import { Component, inject } from '@angular/core';
import { TodoForm } from './todo-form';
import { TodoStoreService } from './todo.store';

/**
 * Coquille du remote en mode AUTONOME (http://localhost:4202).
 * En intégration, le shell charge directement TodoForm exposé.
 */
@Component({
  selector: 'app-root',
  imports: [TodoForm],
  template: `
    <div class="standalone">
      <h1>mfe-todo-form <small>(autonome · 4202)</small></h1>
      <app-todo-form [store]="store" />
      <p class="hint">Tâches ajoutées : {{ store.todos().length }}</p>
    </div>
  `,
  styles: [
    `
      .standalone { max-width: 520px; margin: 2rem auto; font-family: system-ui, sans-serif; padding: 0 1rem; }
      small { color: #9ca3af; font-weight: normal; }
      .hint { color: #6b7280; }
    `,
  ],
})
export class App {
  readonly store = inject(TodoStoreService);
}
