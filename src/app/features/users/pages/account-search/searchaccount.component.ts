import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UsersService } from '../../../../services/users.service';

@Component({
  selector: 'app-searchaccount',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, HttpClientModule, FormsModule, RouterModule],
  templateUrl: './searchaccount.component.html',
  styleUrls: ['./searchaccount.component.css']
})
export class SearchaccountComponent implements OnInit {
  searchform!: FormGroup;   // Form group for email input
  error: string = '';       // Error message for UI
  message: string = '';     // Success/info message
  otp: any;                 // Stores OTP response

  constructor(private usersService: UsersService, private router: Router) {}

  ngOnInit(): void {
    // Initialize form with email validation
    this.searchform = new FormGroup({
      user_email: new FormControl('', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
      ])
    });
  }

  // Trigger search for user by email and send OTP if found
  searchAccount(): void {
    if (this.searchform.invalid) return;

    const email = this.searchform.value.user_email;
    localStorage.setItem('email', email);

    this.usersService.getUserByEmail(email).subscribe(
      (response: any) => {
        // If no user found
        if (response.users.length == 0) {
          this.error = 'Failed to find account';
          return;
        }

        // If one user found, navigate to OTP verification and send OTP
        if (response.users.length == 1) {
          this.router.navigate(['/verify']);
          this.usersService.sendOtp(email).subscribe(
            (otpResponse) => {
              this.otp = otpResponse;
              localStorage.setItem('otp', this.otp.otp);
            },
            (error) => {
              console.error('Error sending OTP:', error);
            }
          );
        }
      },
      (error) => {
        this.error = error.error?.message || 'Failed to find account';
      }
    );
  }

  // Cancel and navigate back to home
  cancel(): void {
    this.router.navigate(['/']);
  }
}
