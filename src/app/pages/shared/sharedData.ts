import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })

export class SharedData {
  // Define any shared data properties or methods here
  siteTitle = 'The Golf Scoring System';
  loginURL = 'https://example.com/login'; // Replace with your actual login URL
  dashboardTitle = 'Golf Scoring System Administration';
}

export interface LoginDataInterface {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginResponseInterface {
  loginSuccess: boolean;
  message: string;
  timeLoggedIn: string;
  failedLoginAttempts: number;
}
