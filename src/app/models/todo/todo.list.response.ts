export interface TodoListResponse {
    totalCount: number;
    todoItems: Todo[];
}

export interface Todo {
    id: string;
    title: string;
    description: string;
    isCompleted: boolean;
    createdOn: Date;
    lastUpdatedOn: Date | null;
}