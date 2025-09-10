import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { addUser } from '../../../../store/user.action';
import { UsersService } from '../../../../services/users.service';

@Component({
  selector: 'app-otp-login',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    HttpClientModule,
    CommonModule
  ],
  templateUrl: './user-otp-login.component.html',
  styleUrls: ['./user-otp-login.component.css']
})
export class OtpLoginComponent implements OnInit {

  emailForm!: FormGroup;
  otpForm!: FormGroup;

  otpSent = false;
  message = '';
  error = '';
  success = false;

  constructor(
    private userService: UsersService,
    private router: Router,
    private store: Store
  ) {}

  ngOnInit(): void {
    // Step 1: Email form
    this.emailForm = new FormGroup({
      user_email: new FormControl('', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ])
    });

    // Step 2: OTP form
    this.otpForm = new FormGroup({
      user_email: new FormControl('', [Validators.required, Validators.email]),
      entered_otp: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(6),
      ]),
    });
  }

  // Step 1: Send OTP
  sendOtp(): void {
    if (this.emailForm.invalid) {
      this.emailForm.markAllAsTouched();
      return;
    }

    const email = this.emailForm.value.user_email.toLowerCase().trim();

    this.userService.sendOtp(email).subscribe({
      next: (res) => {
        this.message = res.message;
        this.success = true;
        this.error = '';
        this.otpSent = true;

        // Pre-fill email in OTP form
        this.otpForm.patchValue({ user_email: email });
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to send OTP';
        this.message = '';
        this.success = false;
      },
    });
  }

  // Step 2: Verify OTP and login
  verifyOtp(): void {
    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
      return;
    }

    const { user_email, entered_otp } = this.otpForm.value;

    this.userService.verifyOtp(user_email, entered_otp).subscribe({
      next: (response) => {
        console.log('OTP Login Response:', response);

        const { token, user, message } = response;

        // Save data in localStorage
        localStorage.setItem('email', user.user_email);
        localStorage.setItem('user_id', user.user_id);
        localStorage.setItem('token', token);

        // Dispatch to NgRx store
        this.store.dispatch(addUser({ user }));

        this.message = message || 'Login successful via OTP';
        this.error = '';
        this.success = true;

        // Navigate based on role
        if (user.user_role === 'admin') {
          this.router.navigate(['/admin']);
          return;
        }

        this.router.navigate(['']);
      },
      error: (err) => {
        this.error = err.error?.message || 'OTP verification failed';
        this.message = '';
        this.success = false;
        console.error('OTP Login Error:', err);
      },
    });
  }

  // Back to normal login
  backToLogin(): void {
    this.router.navigate(['/login']);
  }
}
