
    export type RemoteKeys = 'mfe_todo_list/TodoList';
    type PackageType<T> = T extends 'mfe_todo_list/TodoList' ? typeof import('mfe_todo_list/TodoList') :any;