import { CommonModule, NgIf } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UsersService } from '../../../../services/users.service';

@Component({
  selector: 'app-verifyaccount',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgIf, HttpClientModule, RouterModule],
  templateUrl: './verifyaccount.component.html',
  styleUrls: ['./verifyaccount.component.css']
})
export class VerifyaccountComponent implements OnInit {
  verifyform!: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = false;

  constructor(private verifyService: UsersService, private router: Router) {}

  ngOnInit(): void {
    this.verifyform = new FormGroup({
      otp: new FormControl('', [
        Validators.required,
        Validators.pattern(/^[0-9]{6}$/)
      ])
    });
  }

  onVerify(): void {
    if (this.verifyform.invalid) {
      this.errorMessage = 'Please enter a valid 6-digit OTP';
      return;
    }

    const email = localStorage.getItem('email');
    if (!email) {
      this.errorMessage = 'No email found. Please restart the process.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.verifyService.verifyOtp(email, this.verifyform.value.otp).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.message === 'OTP verified') {
          this.successMessage = 'OTP verified successfully!';
          this.router.navigate(['/update-password']);
        } else {
          this.errorMessage = res.message || 'Verification failed';
        }
      },
      error: (err) => {
        this.isLoading = false;
        if (err.status === 400) {
          this.errorMessage = err.error?.message || 'Invalid OTP';
        } else if (err.status === 401) {
          this.errorMessage = 'Incorrect OTP';
        } else {
          this.errorMessage = 'Server error. Please try again.';
        }
      }
    });
  }
}
