import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  private router = inject(Router);
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  submitted = false;
  errorCredenciales = false;

  frmLogin = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });

  get fp() {
    return this.frmLogin.controls;
  }

  ngOnInit(): void {
    const username = sessionStorage.getItem('username');
    const password = sessionStorage.getItem('password');
    if (username && password) {
      this.router.navigate(['/admin']);
    }
  }

  login(): void {
    this.submitted = true;
    this.errorCredenciales = false;
    if (this.frmLogin.invalid) return;

    const username = this.fp['username'].value ?? '';
    const password = this.fp['password'].value ?? '';

    this.authService.validar(username, password).subscribe({
      next: () => {
        sessionStorage.setItem('username', username);
        sessionStorage.setItem('password', password);
        this.router.navigate(['/admin']);
      },
      error: () => {
        this.errorCredenciales = true;
        this.cdr.detectChanges();
      },
    });
  }
}
