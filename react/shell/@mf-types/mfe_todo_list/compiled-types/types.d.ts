/** Type d'une tâche. Dupliqué dans chaque app (contrat partagé minimal). */
export interface Todo {
    id: number;
    text: string;
    done: boolean;
}
