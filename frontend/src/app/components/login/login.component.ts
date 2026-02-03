import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Role } from '../../models/user.model';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="login-page-wrapper animate-fade-in">
      <div class="background-elements">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="blob blob-3"></div>
      </div>

      <div class="login-container">
        <div class="login-card">
          <div class="login-header">
            <div class="logo-box">
              <img src="/logo.png" alt="Padel Logo" class="logo-img">
            </div>
            <h2 class="auth-title">Welcome Back</h2>
            <p class="auth-subtitle">Sign in to book your next padel session</p>
          </div>

          <form (ngSubmit)="onSubmit()" class="auth-form">
            <div class="form-group mb-4">
              <label class="form-label">Email address</label>
              <div class="input-wrapper">
                <i class="fas fa-envelope input-icon"></i>
                <input type="email" class="premium-input" [(ngModel)]="email" name="email" required placeholder="name@example.com">
              </div>
            </div>

            <div class="form-group mb-4">
              <label class="form-label">Password</label>
              <div class="input-wrapper">
                <i class="fas fa-lock input-icon"></i>
                <input type="password" class="premium-input" [(ngModel)]="password" name="password" required placeholder="••••••••">
              </div>
            </div>

            <div *ngIf="error" class="error-bubble mb-4">
              <i class="fas fa-exclamation-circle me-2"></i> {{ error }}
            </div>

            <button type="submit" class="btn-premium-auth w-100 py-3" [disabled]="loading">
              <span *ngIf="!loading">SIGN IN <i class="fas fa-arrow-right ms-2 mt-1"></i></span>
              <span *ngIf="loading" class="spinner-border spinner-border-sm"></span>
            </button>
          </form>

          <div class="auth-footer mt-4">
            <p class="mb-0">New player? <a routerLink="/register" class="auth-link">Register here</a></p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-page-wrapper {
      min-height: calc(100vh - 80px);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      background: var(--light);
      padding: 2rem;
    }

    /* Background blobs for premium depth */
    .background-elements {
      position: absolute;
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
      z-index: 0;
      overflow: hidden;
    }

    .blob {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.15;
      animation: moveBlobs 20s infinite alternate;
    }

    .blob-1 {
      width: 400px;
      height: 400px;
      background: #4834d4;
      top: -100px;
      right: -100px;
    }

    .blob-2 {
      width: 350px;
      height: 350px;
      background: #eb3b9e;
      bottom: -50px;
      left: -50px;
      animation-delay: -5s;
    }

    .blob-3 {
      width: 300px;
      height: 300px;
      background: #20bf6b;
      top: 50%;
      left: 30%;
      animation-delay: -10s;
    }

    @keyframes moveBlobs {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(50px, 50px) scale(1.1); }
    }

    .login-container {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 480px;
    }

    .login-card {
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.5);
      padding: 3rem;
      border-radius: 32px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }

    :host-context(.dark-mode) .login-card {
      background: rgba(15, 23, 42, 0.8);
      border-color: rgba(255, 255, 255, 0.1);
    }

    .logo-box {
      width: 60px;
      height: 60px;
      background: var(--gradient-primary);
      border-radius: 16px;
      padding: 10px;
      margin: 0 auto 1.5rem;
      box-shadow: 0 10px 20px rgba(72, 52, 212, 0.2);
    }

    .logo-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: brightness(0) invert(1);
    }

    .auth-title {
      font-family: 'Outfit', sans-serif;
      font-weight: 800;
      font-size: 2.25rem;
      color: var(--text-main);
      margin-bottom: 0.5rem;
      letter-spacing: -1px;
    }

    .auth-subtitle {
      color: var(--text-muted);
      font-size: 1rem;
      margin-bottom: 2.5rem;
    }

    .form-label {
      font-weight: 600;
      font-size: 0.9rem;
      color: var(--text-main);
      margin-bottom: 0.75rem;
      display: block;
    }

    .input-wrapper {
      position: relative;
    }

    .input-icon {
      position: absolute;
      left: 1.25rem;
      top: 50%;
      transform: translateY(-50%);
      color: #94a3b8;
      transition: color 0.3s ease;
    }

    .premium-input {
      width: 100%;
      padding: 1rem 1.25rem 1rem 3.5rem;
      background: rgba(248, 250, 252, 0.8);
      border: 2px solid transparent;
      border-radius: 16px;
      font-weight: 500;
      color: var(--text-main);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    :host-context(.dark-mode) .premium-input {
      background: rgba(30, 41, 59, 0.5);
    }

    .premium-input:focus {
      background: white;
      border-color: var(--primary);
      box-shadow: 0 0 0 4px rgba(72, 52, 212, 0.1);
      outline: none;
    }

    .premium-input:focus + .input-icon {
      color: var(--primary);
    }

    .error-bubble {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
      padding: 0.75rem 1rem;
      border-radius: 12px;
      font-size: 0.875rem;
      font-weight: 500;
      border: 1px solid rgba(239, 68, 68, 0.2);
    }

    .btn-premium-auth {
      background: var(--gradient-primary);
      border: none;
      color: white;
      font-weight: 700;
      font-size: 1rem;
      border-radius: 16px;
      box-shadow: 0 10px 25px rgba(72, 52, 212, 0.3);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .btn-premium-auth:hover:not(:disabled) {
      transform: translateY(-3px);
      box-shadow: 0 15px 30px rgba(72, 52, 212, 0.4);
    }

    .btn-premium-auth:active {
      transform: translateY(-1px);
    }

    .btn-premium-auth:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .auth-link {
      color: var(--primary);
      font-weight: 700;
      text-decoration: none;
      transition: all 0.2s ease;
    }

    .auth-link:hover {
      text-decoration: underline;
      filter: brightness(1.2);
    }

    .auth-footer p {
      color: var(--text-muted);
      font-weight: 500;
    }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(private authService: AuthService, private router: Router) { }

  onSubmit() {
    this.loading = true;
    this.error = '';
    this.authService.login(this.email, this.password)
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: (user) => {
          if (user.role === Role.ADMIN) {
            this.router.navigate(['/admin']);
          } else {
            this.router.navigate(['/dashboard']);
          }
        },
        error: (err) => {
          console.error('Login error:', err);
          this.error = typeof err === 'string' ? err : 'Invalid email or password';
        }
      });
  }
}
