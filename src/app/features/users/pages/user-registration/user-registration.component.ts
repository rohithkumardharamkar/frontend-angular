// ==============================
//  Angular & Core Imports
// ==============================
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

// ==============================
//  Application Services & Models
// ==============================
import { User } from '../../models/user.model';
import { UsersService } from '../../../../services/users.service';

@Component({
  selector: 'app-user-registration',
  templateUrl: './user-registration.component.html',
  styleUrls: ['./user-registration.component.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class UserRegistrationComponent implements OnInit {

  // ==============================
  //  Form & UI State Variables
  // ==============================
  registerForm!: FormGroup;                     // Main registration form
  fieldErrors: { [key: string]: string } = {};  // Field-specific server errors
  generalError: string = '';                    // General/global error message
  successMessage: string = '';                  // Success message after registration
  showPassword: boolean = false;                // Toggle for password visibility
  submitting: boolean = false;                  // Submission loading state

  constructor(
    private userService: UsersService,
    private router: Router
  ) {}

  // ==============================
  //  Lifecycle Hook
  // ==============================
  ngOnInit(): void {
    // Initialize form controls with validations
    this.registerForm = new FormGroup({
      // Full Name: Letters + spaces allowed, trims later
      user_name: new FormControl('', [
        Validators.required,
        Validators.pattern(/^\s*[A-Za-z]+(?:\s+[A-Za-z]+)*\s*$/)
      ]),
      // Email: Must match proper email pattern
      user_email: new FormControl('', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
      ]),
      // Password: Minimum 8 chars, must contain upper, lower, number, special char
      user_password: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/)
      ])
    });
  }

  // ==============================
  //  Getter for Form Controls
  //  (Used in HTML template)
  // ==============================
  get f() {
    return this.registerForm.controls;
  }

  // ==============================
  //  UI Helper Methods
  // ==============================

  // Toggle between showing and hiding password
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  // Password strength checks (for inline hints)
  checkHasNumber(password: string): boolean {
    return /\d/.test(password || '');
  }
  checkHasUpperCase(password: string): boolean {
    return /[A-Z]/.test(password || '');
  }
  checkHasLowerCase(password: string): boolean {
    return /[a-z]/.test(password || '');
  }
  checkHasSpecialChar(password: string): boolean {
    return /[!@#$%^&*(),.?":{}|<>]/.test(password || '');
  }

  // ==============================
  //  Form Submission Handler
  // ==============================
  onRegister(): void {
    // Reset previous messages & errors
    this.fieldErrors = {};
    this.generalError = '';
    this.successMessage = '';

    // If form is invalid, mark all fields & show error
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.generalError = 'Please fill all required fields correctly.';
      return;
    }

    // Extract and clean form data
    const rawUser = this.registerForm.value;    
    const user: User = {
      ...rawUser,
      user_email: rawUser.user_email.trim().toLowerCase(),
      user_name: rawUser.user_name.trim(),
      user_password: rawUser.user_password.trim()
    };

    this.submitting = true;

    // ==============================
    //  API Call: Register User
    // ==============================
    this.userService.registerUser(user).subscribe({
      next: (res) => {
        this.submitting = false;
        this.successMessage = res.message || 'User registered successfully!';
        this.registerForm.reset();

        // Redirect to login after short delay
        setTimeout(() => this.router.navigate(['/auth/login']), 1500);
      },
      error: (err) => {
        this.submitting = false;

        // Field-level backend validation errors (400)
        if (err.status === 400 && err.error?.errors) {
          this.fieldErrors = err.error.errors;
          this.generalError = err.error.message || '';
        } 
        // Conflict error (409 - user already exists)
        else if (err.status === 409) {
          this.generalError = err.error?.message || 'User already exists.';
        }
        // Generic error for other cases
        else {
          this.generalError = err.error?.message || 'Registration failed. Please try again.';
        }
      }
    });
  }
}
