import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Login } from '../model/login';

@Component({
  selector: 'app-login-fony',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-fony.component.html',
  styleUrl: './login-fony.component.scss',
})
export class LoginFonyComponent {
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  public frmLogin = this.fb.group({
    email: ['maria@mail.com'],
    password: ['12345'],
  });

  login() {
    const login: Login = {
      email: this.frmLogin.controls['email'].value ?? '',
      password: this.frmLogin.controls['password'].value ?? '',
    };

    this.authService.login(login).subscribe({
      next: (res) => {
        console.log(res);
        sessionStorage.setItem('access_token',res.access_token)
        sessionStorage.setItem('refresh_token',res.refresh_token)
        this.router.navigate(['home']);
      },
      error(err) {},
      complete() {},
    });
  }
}
