import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private authService: AuthService, 
              private router: Router, 
              private fb: FormBuilder
    ) {
      this.loginForm = this.fb.group({
        email: ["", Validators.required],
        password: ["", Validators.required]
      });
    }

    login(){
      if(this.loginForm.invalid){
        return;
      }

      this.authService.login(this.loginForm.value).subscribe({
        next: (response) => {
          this.authService.saveToken(response.data.token);
          this.authService.saveUserClaims(response.data.name, response.data.email);
          this.router.navigate(['/todo-list']);
        },
        error: (err) => {
          console.error(err);
        }
      })
    }
}
