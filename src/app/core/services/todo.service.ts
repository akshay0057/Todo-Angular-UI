import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.production';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../models/api-response';
import { Todo, TodoListResponse } from '../../models/todo/todo.list.response';
import { CreateTodoResponse } from '../../models/todo/todo.create.response';
import { CreateTodoRequest } from '../../models/todo/todo.create.request';
import { UpdateTodoRequest } from '../../models/todo/todo.update.request';
import { TodoListRequest } from '../../models/todo/todo.list.request';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private apiUrl = environment.apiUrl + "/todo";

  constructor(private http: HttpClient) { }

  getTodos(todoListReq: TodoListRequest): Observable<ApiResponse<TodoListResponse>>{
    if(todoListReq.isCompleted === null || todoListReq.isCompleted === undefined){
         return this.http.get<ApiResponse<TodoListResponse>>(
        `${this.apiUrl}/all?pageNumber=${todoListReq.pageNumber}&pageSize=${todoListReq.pageSize}&searchText=${todoListReq.searchText}`
    );
    }

    return this.http.get<ApiResponse<TodoListResponse>>(
      `${this.apiUrl}/all?isCompleted=${todoListReq.isCompleted}&pageNumber=${todoListReq.pageNumber}&pageSize=${todoListReq.pageSize}&searchText=${todoListReq.searchText}`
    );
  }

  getTodoById(id: string): Observable<ApiResponse<Todo>>{
    return this.http.get<ApiResponse<Todo>>(
      `${this.apiUrl}/get/${id}`
    );
  }

  createTodo(createTodoReq: CreateTodoRequest): Observable<ApiResponse<CreateTodoResponse>>{
    return this.http.post<ApiResponse<CreateTodoResponse>>(
      `${this.apiUrl}/create`,
      createTodoReq
    );
  }

  updateTodo(id: string, updateTodoReq: UpdateTodoRequest): Observable<ApiResponse<string>>{
    return this.http.put<ApiResponse<string>>(
      `${this.apiUrl}/update/${id}`,
      updateTodoReq
    );
  }

  deleteTodo(id: string): Observable<ApiResponse<string>>{
    return this.http.delete<ApiResponse<string>>(
      `${this.apiUrl}/delete/${id}`
    );
  }

  updateTodoStatus(id: string, isCompleted: boolean): Observable<ApiResponse<Todo>>{
    return this.http.patch<ApiResponse<Todo>>(
      `${this.apiUrl}/completed/${id}?isCompleted=${isCompleted}`,
      null
    );
  }
}
