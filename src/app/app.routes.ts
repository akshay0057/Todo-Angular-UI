import { Routes } from '@angular/router';
import { TodoListComponent } from './features/todo/todo-list/todo-list.component';
import { authGuard } from './core/guards/auth.guard';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { AddTodoComponent } from './features/todo/add-todo/add-todo.component';
import { EditTodoComponent } from './features/todo/edit-todo/edit-todo.component';
import { ProfileComponent } from './shared/profile/profile.component';

export const routes: Routes = [
    {path: "", redirectTo: "login", pathMatch: "full"},
    {path: "login", component: LoginComponent},
    {path: "signup", component: RegisterComponent},
    {path: "todo-list", component: TodoListComponent, canActivate: [authGuard]},
    {path: "todo/add", component: AddTodoComponent, canActivate: [authGuard]},
    {path: "todo/edit/:id", component: EditTodoComponent, canActivate: [authGuard]},
    {path: "profile", component: ProfileComponent, canActivate: [authGuard]},
];
