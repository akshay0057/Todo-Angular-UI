import { Component } from '@angular/core';
import { TodoService } from '../../../core/services/todo.service';
import { Router, RouterLink } from '@angular/router';
import { Todo, TodoListResponse } from '../../../models/todo/todo.list.response';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'todo-list',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css',
  standalone: true
})
export class TodoListComponent {
  // Properties
  todos: Todo[] = [];
  totalCount: number = 0;

  pageNumber: number = 1;
  pageSize: number = 10;
  searchText: string = '';
  isCompleted: boolean | null = null;

  get totalPages(): number {
    return Math.ceil(this.totalCount / this.pageSize);
  }

  constructor(private todoService: TodoService,
    private router: Router
  ) { }

  // On component initialization, load the todos
  ngOnInit() {
    this.loadTodos();
  }

  // Method to load todos from the service
  loadTodos() {
    this.todoService.getTodos({isCompleted: this.isCompleted, pageNumber: this.pageNumber, pageSize: this.pageSize, searchText: this.searchText}).subscribe({
      next: (response) => {
          this.todos = response.data.todoItems;
          this.totalCount = response.data.totalCount;
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  // Method to navigate to the next page of todos
  nextPage() {
    if(this.pageNumber < this.totalPages) {
      this.pageNumber++;
      this.loadTodos();
    }
  }

  // Method to navigate to the previous page of todos
  previousPage() {
    if(this.pageNumber > 1){
      this.pageNumber--;
      this.loadTodos();
    }
  }

  // Method to handle search functionality
  search(searchText: string){
    this.searchText = searchText;
    this.pageNumber = 1;
    this.loadTodos();
  }

  // Method to handle filter functionality
  deleteTodo(id: string) {

    Swal.fire({

      title: 'Delete Todo?',

      text: 'You will not be able to recover this record!',

      icon: 'warning',

      showCancelButton: true,

      confirmButtonColor: '#dc3545',

      cancelButtonColor: '#6c757d',

      confirmButtonText: 'Yes, Delete It',

      cancelButtonText: 'Cancel'

    }).then((result) => {

      if (result.isConfirmed) {

        this.todoService
          .deleteTodo(id)
          .subscribe({

            next: () => {

              Swal.fire({

                icon: 'success',

                title: 'Deleted',

                text: 'Todo deleted successfully',

                timer: 1500,

                showConfirmButton: false

              });

              this.loadTodos();
            },

            error: () => {

              Swal.fire({

                icon: 'error',

                title: 'Oops...',

                text: 'Something went wrong'

              });
            }
          });
      }
    });
  }


}
