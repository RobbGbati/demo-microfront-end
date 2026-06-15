import { Component, OnInit, Type, inject, signal } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { TodoStoreService } from './todo.store';

@Component({
  selector: 'app-root',
  imports: [NgComponentOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  /** L'unique instance de l'état, détenue par le shell. */
  readonly store = inject(TodoStoreService);

  /** Classes des composants distants, chargées au runtime (null avant). */
  formComponent = signal<Type<unknown> | null>(null);
  listComponent = signal<Type<unknown> | null>(null);

  /**
   * Inputs passés aux DEUX remotes via NgComponentOutlet.
   * Le même objet `store` -> état partagé entre les micro-frontends.
   */
  readonly remoteInputs = { store: this.store };

  async ngOnInit(): Promise<void> {
    // Téléchargement runtime des composants exposés par les remotes.
    const [form, list] = await Promise.all([
      loadRemoteModule('mfe-todo-form', './TodoForm'),
      loadRemoteModule('mfe-todo-list', './TodoList'),
    ]);
    this.formComponent.set(form.TodoForm);
    this.listComponent.set(list.TodoList);
  }
}
