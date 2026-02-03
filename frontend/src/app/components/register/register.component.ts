import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { finalize } from 'rxjs/operators';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    template: `
    <div class="register-page-wrapper animate-fade-in">
      <div class="background-elements">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="blob blob-3"></div>
      </div>

      <div class="register-container">
        <div class="register-card shadow-premium">
          <div *ngIf="!success">
            <div class="register-header">
              <div class="logo-box">
                <img src="/logo.png" alt="Padel Logo" class="logo-img">
              </div>
              <h2 class="auth-title">Join the Padel Community</h2>
              <p class="auth-subtitle">Register now and start booking your sessions</p>
            </div>

            <form (ngSubmit)="onSubmit()" class="auth-form">
              <div class="row">
                <div class="col-md-6 mb-4">
                  <label class="form-label">First Name</label>
                  <div class="input-wrapper">
                    <i class="fas fa-user input-icon"></i>
                    <input type="text" class="premium-input" [(ngModel)]="prenom" name="prenom" required placeholder="John">
                  </div>
                </div>
                <div class="col-md-6 mb-4">
                  <label class="form-label">Last Name</label>
                  <div class="input-wrapper">
                    <i class="fas fa-user-tag input-icon"></i>
                    <input type="text" class="premium-input" [(ngModel)]="nom" name="nom" required placeholder="Doe">
                  </div>
                </div>
              </div>

              <div class="form-group mb-4">
                <label class="form-label">Email address</label>
                <div class="input-wrapper">
                  <i class="fas fa-envelope input-icon"></i>
                  <input type="email" class="premium-input" [(ngModel)]="email" name="email" required placeholder="john@example.com">
                </div>
              </div>

              <div class="form-group mb-4">
                <label class="form-label">Password</label>
                <div class="input-wrapper">
                  <i class="fas fa-lock input-icon"></i>
                  <input type="password" class="premium-input" [(ngModel)]="password" name="password" required placeholder="••••••••">
                </div>
              </div>

              <div class="form-group mb-4">
                <label class="form-label">Phone Number</label>
                <div class="input-wrapper">
                  <i class="fas fa-phone-alt input-icon"></i>
                  <input type="tel" class="premium-input" [(ngModel)]="telephone" name="telephone" required placeholder="+216 55 123 456">
                </div>
              </div>

              <div *ngIf="error" class="error-bubble mb-4">
                <i class="fas fa-exclamation-circle me-2"></i> {{ error }}
              </div>

              <button type="submit" class="btn-premium-auth w-100 py-3 mt-2" [disabled]="loading">
                <span *ngIf="!loading">REGISTER NOW <i class="fas fa-check-circle ms-2"></i></span>
                <span *ngIf="loading" class="spinner-border spinner-border-sm"></span>
              </button>
            </form>

            <div class="auth-footer mt-4 text-center">
              <p class="mb-0">Already have an account? <a routerLink="/login" class="auth-link">Login here</a></p>
            </div>
          </div>

          <div *ngIf="success" class="success-view text-center py-4">
            <div class="success-icon-wrapper mb-4">
              <i class="fas fa-check-circle"></i>
            </div>
            <h3 class="success-title">Registration Successful!</h3>
            <p class="success-text">You can now login using the credentials you just created.</p>
            <button routerLink="/login" class="btn-premium-auth px-5 py-3 mt-4 mx-auto">
              GO TO LOGIN <i class="fas fa-sign-in-alt ms-2"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .register-page-wrapper {
      min-height: calc(100vh - 80px);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
      background: var(--light);
      padding: 3rem 1.5rem;
    }

    .background-elements {
      position: absolute;
      width: 100%;
      height: 100%;
      top: 0;
      left: 0;
      z-index: 0;
    }

    .blob {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.12;
      animation: moveBlobs 25s infinite alternate;
    }

    .blob-1 { width: 500px; height: 500px; background: #4834d4; top: -100px; left: -100px; }
    .blob-2 { width: 400px; height: 400px; background: #eb3b9e; bottom: -50px; right: -50px; animation-delay: -7s; }
    .blob-3 { width: 350px; height: 350px; background: #20bf6b; top: 10%; right: 20%; animation-delay: -12s; }

    @keyframes moveBlobs {
      0% { transform: translate(0, 0) scale(1); }
      100% { transform: translate(60px, 60px) scale(1.15); }
    }

    .register-container {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 600px;
    }

    .register-card {
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(25px);
      -webkit-backdrop-filter: blur(25px);
      border: 1px solid rgba(255, 255, 255, 0.5);
      padding: 3.5rem;
      border-radius: 40px;
      box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.15);
    }

    :host-context(.dark-mode) .register-card {
      background: rgba(15, 23, 42, 0.85);
      border-color: rgba(255, 255, 255, 0.08);
      box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.6);
    }

    .register-header { text-center: center; margin-bottom: 2.5rem; text-align: center; }

    .logo-box {
      width: 50px;
      height: 50px;
      background: var(--gradient-primary);
      border-radius: 14px;
      padding: 8px;
      margin: 0 auto 1.25rem;
      box-shadow: 0 8px 16px rgba(72, 52, 212, 0.2);
    }

    .logo-img { width: 100%; height: 100%; object-fit: contain; filter: brightness(0) invert(1); }

    .auth-title {
      font-family: 'Outfit', sans-serif;
      font-weight: 800;
      font-size: 2rem;
      color: var(--text-main);
      margin-bottom: 0.5rem;
      letter-spacing: -0.5px;
    }

    .auth-subtitle { color: var(--text-muted); font-size: 0.95rem; }

    .form-label { font-weight: 600; font-size: 0.85rem; color: var(--text-main); margin-bottom: 0.6rem; display: block; }

    .input-wrapper { position: relative; }

    .input-icon {
      position: absolute;
      left: 1.15rem;
      top: 50%;
      transform: translateY(-50%);
      color: #94a3b8;
      transition: all 0.3s ease;
      font-size: 0.9rem;
    }

    .premium-input {
      width: 100%;
      padding: 0.9rem 1.25rem 0.9rem 3.25rem;
      background: rgba(248, 250, 252, 0.8);
      border: 2px solid transparent;
      border-radius: 14px;
      font-weight: 500;
      color: var(--text-main);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      font-size: 1rem;
    }

    :host-context(.dark-mode) .premium-input { background: rgba(30, 41, 59, 0.5); }

    .premium-input:focus {
      background: white;
      border-color: var(--primary);
      box-shadow: 0 0 0 4px rgba(72, 52, 212, 0.1);
      outline: none;
    }

    .premium-input:focus + .input-icon { color: var(--primary); }

    .error-bubble {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
      padding: 0.75rem 1rem;
      border-radius: 12px;
      font-size: 0.875rem;
      font-weight: 500;
      border: 1px solid rgba(239, 68, 68, 0.2);
      text-align: center;
    }

    .btn-premium-auth {
      background: var(--gradient-primary);
      border: none;
      color: white;
      font-weight: 700;
      font-size: 1rem;
      border-radius: 14px;
      box-shadow: 0 8px 20px rgba(72, 52, 212, 0.25);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .btn-premium-auth:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 25px rgba(72, 52, 212, 0.35);
    }

    .auth-link { color: var(--primary); font-weight: 700; text-decoration: none; }
    .auth-link:hover { text-decoration: underline; }

    /* Success View */
    .success-icon-wrapper {
      font-size: 5rem;
      color: #20bf6b;
      animation: scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    @keyframes scaleIn {
      0% { transform: scale(0); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }

    .success-title { font-family: 'Outfit', sans-serif; font-weight: 800; font-size: 1.75rem; color: var(--text-main); }
    .success-text { color: var(--text-muted); font-size: 1.1rem; }
  `]
})
export class RegisterComponent {
    nom = '';
    prenom = '';
    email = '';
    telephone = '';
    password = '';
    loading = false;
    success = false;
    error = '';

    constructor(private authService: AuthService) { }

    onSubmit() {
        if (!this.email || !this.password) {
            this.error = 'Please fill in all fields';
            return;
        }
        this.loading = true;
        this.error = '';
        this.authService.register(this.nom, this.prenom, this.email, this.telephone, this.password)
            .pipe(finalize(() => this.loading = false))
            .subscribe({
                next: () => {
                    this.success = true;
                },
                error: (err) => {
                    console.error('Registration error:', err);
                    this.error = typeof err === 'string' ? err : 'Registration failed. Email might already be in use.';
                }
            });
    }
}
