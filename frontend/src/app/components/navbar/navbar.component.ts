import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Role } from '../../models/user.model';
import { ThemeService } from '../../services/theme.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg sticky-top premium-nav">
      <div class="container-fluid px-4">
        <a class="navbar-brand d-flex align-items-center gap-2" routerLink="/">
          <div class="logo-container">
            <img src="/logo.png" alt="Padel Logo" class="logo-img">
          </div>
          <div class="brand-content">
            <span class="brand-title">PADEL</span>
            <span class="brand-subtitle">Reserve & Play</span>
          </div>
        </a>
        
        <button class="navbar-toggler custom-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="toggler-line"></span>
          <span class="toggler-line"></span>
          <span class="toggler-line"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav mx-auto nav-links-container">
            <li class="nav-item" *ngIf="isAdmin()">
              <a class="nav-link premium-link" routerLink="/admin" routerLinkActive="active">
                <div class="link-content">
                  <i class="fas fa-crown link-icon"></i>
                  <span>Admin Panel</span>
                </div>
              </a>
            </li>
            <li class="nav-item" *ngIf="isUser()">
              <a class="nav-link premium-link" routerLink="/dashboard" routerLinkActive="active">
                <div class="link-content">
                  <i class="fas fa-chart-line link-icon"></i>
                  <span>Dashboard</span>
                </div>
              </a>
            </li>
          </ul>
          
          <div class="d-flex align-items-center gap-3 action-buttons">
            <!-- Dark Mode Toggle -->
            <button class="theme-toggle-btn" (click)="toggleTheme()" title="Toggle theme">
              <div class="theme-icon-wrapper">
                <i class="fas fa-moon moon-icon" [class.hidden]="isDarkMode$ | async"></i>
                <i class="fas fa-sun sun-icon" [class.hidden]="!(isDarkMode$ | async)"></i>
              </div>
            </button>

            <ng-container *ngIf="!isAuthenticated()">
              <a class="btn-ghost" routerLink="/login">
                <span>Sign In</span>
              </a>
              <a class="btn-gradient" routerLink="/register">
                <span>Get Started</span>
                <i class="fas fa-arrow-right ms-2"></i>
              </a>
            </ng-container>
            
            <div class="user-dropdown" *ngIf="isAuthenticated()">
              <button class="user-btn" type="button" (click)="isDropdownOpen = !isDropdownOpen">
                <div class="user-avatar">
                  <span>{{ currentUserInitials }}</span>
                  <div class="avatar-ring"></div>
                </div>
                <div class="user-info d-none d-md-block">
                  <span class="user-email">{{ currentUserEmail }}</span>
                  <span class="user-role">{{ getUserRole() }}</span>
                </div>
                <i class="fas fa-chevron-down dropdown-arrow" [class.rotated]="isDropdownOpen"></i>
              </button>
              <ul class="custom-dropdown" [class.show]="isDropdownOpen">
                <li>
                  <a class="dropdown-link" routerLink="/profile" (click)="isDropdownOpen=false">
                    <i class="fas fa-user-circle"></i>
                    <span>My Profile</span>
                  </a>
                </li>
                <li class="dropdown-divider"></li>
                <li>
                  <a class="dropdown-link logout-link" (click)="logout(); $event.preventDefault()" style="cursor: pointer;">
                    <i class="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    /* Premium Navbar Styles */
    .premium-nav {
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 255, 0.98) 100%);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border-bottom: 1px solid rgba(72, 52, 212, 0.1);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.04);
      padding: 1rem 0;
      z-index: 1000;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    :host-context(.dark-mode) .premium-nav {
      background: linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.98) 100%);
      border-bottom: 1px solid rgba(139, 92, 246, 0.2);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    }

    /* Logo Styles */
    .logo-container {
      position: relative;
      width: 52px;
      height: 52px;
      background: linear-gradient(135deg, #4834d4 0%, #eb3b9e 100%);
      border-radius: 14px;
      padding: 8px;
      box-shadow: 0 4px 20px rgba(72, 52, 212, 0.3);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-5px); }
    }

    .navbar-brand:hover .logo-container {
      transform: scale(1.05) rotate(5deg);
      box-shadow: 0 8px 30px rgba(72, 52, 212, 0.4);
    }

    .logo-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: brightness(0) invert(1);
    }

    .brand-content {
      display: flex;
      flex-direction: column;
      line-height: 1.2;
    }

    .brand-title {
      font-family: 'Outfit', sans-serif;
      font-weight: 900;
      font-size: 1.75rem;
      background: linear-gradient(135deg, #4834d4 0%, #eb3b9e 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -1px;
    }

    .brand-subtitle {
      font-family: 'Inter', sans-serif;
      font-size: 0.7rem;
      font-weight: 600;
      color: #95afc0;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    /* Custom Toggler */
    .custom-toggler {
      border: none;
      padding: 0;
      width: 30px;
      height: 24px;
      position: relative;
    }

    .toggler-line {
      display: block;
      width: 100%;
      height: 3px;
      background: linear-gradient(135deg, #4834d4 0%, #eb3b9e 100%);
      border-radius: 2px;
      margin: 5px 0;
      transition: all 0.3s ease;
    }

    /* Navigation Links */
    .nav-links-container {
      gap: 0.5rem;
    }

    .premium-link {
      position: relative;
      padding: 0.75rem 1.5rem !important;
      font-family: 'Inter', sans-serif;
      font-weight: 600;
      font-size: 0.95rem;
      color: #6c757d;
      border-radius: 12px;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: hidden;
    }

    .premium-link::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, rgba(72, 52, 212, 0.1) 0%, rgba(235, 59, 158, 0.1) 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
      border-radius: 12px;
    }

    .premium-link:hover::before,
    .premium-link.active::before {
      opacity: 1;
    }

    .premium-link:hover,
    .premium-link.active {
      color: #4834d4;
      transform: translateY(-2px);
    }

    .link-content {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      position: relative;
      z-index: 1;
    }

    .link-icon {
      font-size: 1rem;
    }

    /* Theme Toggle */
    .theme-toggle-btn {
      position: relative;
      width: 48px;
      height: 48px;
      border-radius: 12px;
      border: none;
      background: linear-gradient(135deg, #f1f2f6 0%, #e1e2e6 100%);
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: hidden;
    }

    :host-context(.dark-mode) .theme-toggle-btn {
      background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
    }

    .theme-toggle-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 4px 20px rgba(72, 52, 212, 0.2);
    }

    .theme-icon-wrapper {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .moon-icon, .sun-icon {
      position: absolute;
      font-size: 1.2rem;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .moon-icon {
      color: #4834d4;
    }

    .sun-icon {
      color: #f7b731;
    }

    .moon-icon.hidden, .sun-icon.hidden {
      opacity: 0;
      transform: rotate(180deg) scale(0);
    }

    /* Action Buttons */
    .btn-ghost {
      padding: 0.75rem 1.75rem;
      font-family: 'Inter', sans-serif;
      font-weight: 700;
      font-size: 0.95rem;
      color: #130f40;
      background: transparent;
      border: 2px solid transparent;
      border-radius: 12px;
      text-decoration: none;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
    }

    :host-context(.dark-mode) .btn-ghost {
      color: #f8fafc;
    }

    .btn-ghost:hover {
      color: #4834d4;
      background: rgba(72, 52, 212, 0.05);
      transform: translateY(-2px);
    }

    .btn-gradient {
      padding: 0.75rem 2rem;
      font-family: 'Inter', sans-serif;
      font-weight: 700;
      font-size: 0.95rem;
      color: white;
      background: linear-gradient(135deg, #4834d4 0%, #eb3b9e 100%);
      border: none;
      border-radius: 12px;
      text-decoration: none;
      box-shadow: 0 4px 20px rgba(72, 52, 212, 0.3);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
      display: inline-flex;
      align-items: center;
    }

    .btn-gradient::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #5a45e5 0%, #f54bb0 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .btn-gradient:hover::before {
      opacity: 1;
    }

    .btn-gradient:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 30px rgba(72, 52, 212, 0.4);
    }

    .btn-gradient span,
    .btn-gradient i {
      position: relative;
      z-index: 1;
    }

    /* User Dropdown */
    .user-dropdown {
      position: relative;
    }

    .user-btn {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem 1rem;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border: 2px solid rgba(72, 52, 212, 0.1);
      border-radius: 16px;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    :host-context(.dark-mode) .user-btn {
      background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
      border-color: rgba(139, 92, 246, 0.2);
    }

    .user-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 20px rgba(72, 52, 212, 0.15);
      border-color: rgba(72, 52, 212, 0.3);
    }

    .user-avatar {
      position: relative;
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #4834d4 0%, #eb3b9e 100%);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 1rem;
      color: white;
      box-shadow: 0 2px 10px rgba(72, 52, 212, 0.3);
    }

    .avatar-ring {
      position: absolute;
      top: -3px;
      left: -3px;
      right: -3px;
      bottom: -3px;
      border: 2px solid transparent;
      border-radius: 50%;
      background: linear-gradient(135deg, #4834d4, #eb3b9e) border-box;
      -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .user-btn:hover .avatar-ring {
      opacity: 1;
    }

    .user-info {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      line-height: 1.3;
    }

    .user-email {
      font-family: 'Inter', sans-serif;
      font-weight: 600;
      font-size: 0.9rem;
      color: var(--text-main);
    }

    .user-role {
      font-family: 'Inter', sans-serif;
      font-size: 0.75rem;
      color: var(--text-muted);
      text-transform: capitalize;
    }

    .dropdown-arrow {
      font-size: 0.75rem;
      color: var(--text-muted);
      transition: transform 0.3s ease;
    }

    .dropdown-arrow.rotated {
      transform: rotate(180deg);
    }

    .custom-dropdown {
      position: absolute;
      top: calc(100% + 0.75rem);
      right: 0;
      min-width: 220px;
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
      padding: 0.5rem;
      list-style: none;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-10px);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 1000;
    }

    :host-context(.dark-mode) .custom-dropdown {
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
    }

    .custom-dropdown.show {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .dropdown-link {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      color: var(--text-main);
      text-decoration: none;
      border-radius: 10px;
      transition: all 0.2s ease;
      font-family: 'Inter', sans-serif;
      font-weight: 500;
      font-size: 0.9rem;
    }

    .dropdown-link:hover {
      background: rgba(72, 52, 212, 0.08);
      color: #4834d4;
      transform: translateX(4px);
    }

    .dropdown-link i {
      font-size: 1rem;
      width: 20px;
      text-align: center;
    }

    .logout-link:hover {
      background: rgba(235, 59, 158, 0.08);
      color: #eb3b9e;
    }

    .dropdown-divider {
      height: 1px;
      background: var(--border-color);
      margin: 0.5rem 0;
      border: none;
    }

    /* Responsive */
    @media (max-width: 991px) {
      .premium-nav {
        padding: 0.75rem 0;
      }

      .logo-container {
        width: 45px;
        height: 45px;
      }

      .brand-title {
        font-size: 1.5rem;
      }

      .nav-links-container {
        margin-top: 1rem;
        gap: 0.5rem;
      }

      .action-buttons {
        margin-top: 1rem;
        justify-content: flex-start !important;
      }
    }
  `]
})
export class NavbarComponent {
  isDropdownOpen = false;
  isDarkMode$: Observable<boolean>;

  constructor(private authService: AuthService, private themeService: ThemeService) {
    this.isDarkMode$ = this.themeService.darkMode$;
  }

  toggleTheme() {
    this.themeService.toggleDarkMode();
  }

  get currentUserEmail() {
    return this.authService.currentUserValue?.email;
  }

  get currentUserInitials() {
    const email = this.currentUserEmail || '';
    return email.charAt(0).toUpperCase();
  }

  isAuthenticated() {
    return this.authService.isAuthenticated();
  }

  isAdmin() {
    return this.authService.isAdmin();
  }

  isUser() {
    return this.authService.isAuthenticated() && this.authService.currentUserValue?.role === Role.ADHERENT;
  }

  getUserRole() {
    const role = this.authService.currentUserValue?.role;
    return role === Role.ADMIN ? 'Administrator' : 'Member';
  }

  logout() {
    this.authService.logout();
    window.location.reload();
  }
}
