
    export type RemoteKeys = 'mfe_todo_form/TodoForm';
    type PackageType<T> = T extends 'mfe_todo_form/TodoForm' ? typeof import('mfe_todo_form/TodoForm') :any;