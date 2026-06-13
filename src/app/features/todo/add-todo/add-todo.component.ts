import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TodoService } from '../../../core/services/todo.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-todo',
  imports: [ReactiveFormsModule],
  templateUrl: './add-todo.component.html',
  styleUrl: './add-todo.component.css'
})
export class AddTodoComponent {
  todoForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private todoService: TodoService,
    private router: Router
  ) {
    this.todoForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
    });
  }

  save() {
    if (this.todoForm.invalid) {

      return;
    }

    this.todoService
      .createTodo(this.todoForm.value)
      .subscribe({

        next: () => {

          Swal.fire({

            icon: 'success',

            title: 'Success',

            text: 'Todo created successfully',

            confirmButtonColor: '#198754'

          }).then(() => {

            this.router.navigate([
              '/todo-list'
            ]);
          });
        },

        error: () => {

          Swal.fire({

            icon: 'error',

            title: 'Error',

            text: 'Failed to create todo'

          });
        }
      });
    }


}
