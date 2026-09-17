import { Component, inject, Injectable, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { LoginDataInterface, SharedData } from '../shared/sharedData';
import { dataService } from '../services/data.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  providers: [SharedData],
})

export class Login {
  private fb = inject(FormBuilder);
  private sharedData = inject(SharedData);
  private dataService = inject(dataService);
  private router = inject(Router);
  private loginData: LoginDataInterface = {
    username: '',
    password: '',
    rememberMe: false,
  };
  siteTitle: string;

  loginModel = signal({
    email: '',
    password: '',
  });


  constructor() {
    this.siteTitle = this.sharedData.siteTitle;
  }

  loginForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    rememberMe: false,
  });

  login(): void {
    if (this.loginForm.invalid) {
      console.log('Form is invalid. Please fill in all required fields.');
      return;
    }

    console.log(this.loginForm.getRawValue());
    console.log(this.loginForm.value);

    const loginData = this.loginForm.getRawValue() as LoginDataInterface;
    console.log("login data", loginData);
    // Call your authentication service here.
    this.dataService.LoginUser(loginData).subscribe(
      (response) => {
        console.log('Login successful:', response);
        // Handle successful login (e.g., redirect to dashboard)
        this.router.navigate(['/dashboard']);
      },
      (error) => {
        console.error('Login failed:', error);
        // Handle login error (e.g., display error message)
      },
    );
  }
}

