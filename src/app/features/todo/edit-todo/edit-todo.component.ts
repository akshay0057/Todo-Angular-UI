import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TodoService } from '../../../core/services/todo.service';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-edit-todo',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-todo.component.html',
  styleUrl: './edit-todo.component.css'
})
export class EditTodoComponent {
  todoForm!: FormGroup;

  id!: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private todoService: TodoService,
    private router: Router
  ){}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id')!;

    this.todoForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      isCompleted: [false]
    });

    this.loadTodo();
  }

  loadTodo() {
    this.todoService.getTodoById(this.id).subscribe({
      next: (response) => {
        this.todoForm.patchValue(response.data);
      }
    });
  }

  update() {
    if (this.todoForm.invalid) {
      return;
    }

    this.todoService
      .updateTodo(
          this.id,
          this.todoForm.value
      )
      .subscribe({

        next: () => {

          Swal.fire({

            icon: 'success',

            title: 'Updated',

            text: 'Todo updated successfully',

            confirmButtonColor: '#0d6efd'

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

            text: 'Failed to update todo'

          });
        }
      });
    }


}