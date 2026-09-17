import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { SignUpDataInterface } from '../shared/sharedData';
import { dataService } from '../services/data.service';

const passwordsMatchValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const password = control.get('password')?.value;
  const verifyPassword = control.get('verifyPassword')?.value;

  return password === verifyPassword ? null : { passwordMismatch: true };
};

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {
  private readonly formBuilder = inject(FormBuilder);
  private readonly dataService = inject(dataService);
  private readonly signUpData: SignUpDataInterface = {
    username: '',
    password: '',
    emailAddress: '',
  };

  readonly signupForm = this.formBuilder.nonNullable.group(
    {
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      password: ['', Validators.required],
      verifyPassword: ['', Validators.required],
    },
    { validators: passwordsMatchValidator }
  );

  signup(): void {
    console.log('in signup', this.signupForm.invalid);
    this.signupForm.markAllAsTouched();
    console.log('Signup data:', this.signupForm.getRawValue());
    if (this.signupForm.invalid) {
      return;
    }
    console.log('Signup form is valid', this.signupForm.invalid);
    const { email, username, password } = this.signupForm.getRawValue();
    this.signUpData.emailAddress = email;
    this.signUpData.username = username;
    this.signUpData.password = password;

    this.dataService.SignUpUser(this.signUpData).subscribe({
      next: (response) => {
        console.log('Login successful:', response);

        // Handle successful sign up, hide details form and show success message
      },
      error: (error) => {
        console.error('Login failed:', error);
        // Handle login error (e.g., display error message)
      },
    });
  }
}
