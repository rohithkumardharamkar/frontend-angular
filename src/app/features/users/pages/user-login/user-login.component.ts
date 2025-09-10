import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { addUser } from '../../../../store/user.action';
import { UsersService } from '../../../../services/users.service';

@Component({
  selector: 'app-user-login',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    HttpClientModule,
    CommonModule
  ],
  templateUrl: './user-login.component.html',
  styleUrls: ['./user-login.component.css']
})
export class LoginComponent implements OnInit {

  loginform!: FormGroup;

  error = '';
  message = '';

  constructor(
    private userService: UsersService,
    private router: Router,
    private store: Store
  ) {}


  ngOnInit(): void {
    this.loginform = new FormGroup({
      user_email: new FormControl('', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ]),

      user_password: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
      ]),
    });
  }

 
  get f() {
    return this.loginform.controls;
  }

  
  onLogin(): void {
    if (this.loginform.invalid) {
      this.loginform.markAllAsTouched();
      return;
    }

    const loginData = {
      ...this.loginform.value,
      user_email: this.loginform.value.user_email.toLowerCase().trim() 
    };

    this.userService.loginUser(loginData).subscribe({
      next: (response) => {
        console.log('yyyy',response);
        
        const { token, user, message } = response;
        console.log('Backend Response:', response);

        localStorage.setItem('email', user.user_email);
        localStorage.setItem('user_id', user.user_id);
        localStorage.setItem('token', token);


        this.message = message || 'Login successful';
        this.error = '';

        this.store.dispatch(addUser({ user }));

        if (user.user_role === 'admin') {
          this.router.navigate(['/admin']);
          return
        }

        this.router.navigate(['']);
      },
      error: (err) => {
        this.error = err.error?.message || 'Invalid email or password';
        this.message = '';
        console.error('Login Error:', err);
      }
    });
  }

  /**
   * Navigates to forgot-password page
   */
  forgotPassword(): void {
    this.router.navigate(['/forgot-password']);
  }
}
