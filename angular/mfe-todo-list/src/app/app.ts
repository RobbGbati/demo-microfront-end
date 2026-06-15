import { Component, inject } from '@angular/core';
import { TodoList } from './todo-list';
import { TodoStoreService } from './todo.store';

/**
 * Coquille du remote en mode AUTONOME (http://localhost:4201).
 * En intégration, le shell charge directement TodoList exposé et lui fournit
 * son propre store. Ici on utilise un store local de démonstration.
 */
@Component({
  selector: 'app-root',
  imports: [TodoList],
  template: `
    <div class="standalone">
      <h1>mfe-todo-list <small>(autonome · 4201)</small></h1>
      <app-todo-list [store]="store" />
    </div>
  `,
  styles: [
    `
      .standalone { max-width: 520px; margin: 2rem auto; font-family: system-ui, sans-serif; padding: 0 1rem; }
      small { color: #9ca3af; font-weight: normal; }
    `,
  ],
})
export class App {
  readonly store = inject(TodoStoreService);
}
