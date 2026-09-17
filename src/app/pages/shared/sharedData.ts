import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SharedData {
  // Define any shared data properties or methods here
  siteTitle = 'The Golf Scoring System';
  loginURL = 'https://example.com/login'; // Replace with your actual login URL
  dashboardTitle = 'Golf Scoring System Administration';
  // User role flags
  isSuperAdmin: boolean = true; // Default value, will be updated elsewhere
  isAdmin: boolean = true; // Default value, will be updated elsewhere
  isPowerUser: boolean = true;
  thisYear: string = new Date().getFullYear().toString();
  footerText: string = `© ${this.thisYear} The Golf Scoring System. All rights reserved.`;
}

export interface LoginDataInterface {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface SignUpDataInterface {
  username: string;
  password: string;
  emailAddress: string;
}

export interface LoginResponseInterface {
  loginSuccess: boolean;
  message: string;
  timeLoggedIn: string;
  failedLoginAttempts: number;
}

// role flags moved into SharedData class
