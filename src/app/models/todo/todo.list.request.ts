import { PaginationRequest } from "./pagination.request";

export interface TodoListRequest extends PaginationRequest {
    isCompleted: boolean | null;
}