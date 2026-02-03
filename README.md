# 🎾 Padel Reserve & Play - Premium Court Reservation System

![Padel Logo](frontend/public/logo.png)

A modern, high-performance web application for managing padel tennis court reservations. Built with **Spring Boot** and **Angular**, this project features a premium design system with glassmorphism, dynamic animations, and a seamless user experience.

---

## ✨ Features

### 👤 User Experience
- **Premium Design**: Modern interface using Glassmorphism and vibrant gradients.
- **Responsive Interface**: Fully optimized for mobile, tablet, and desktop.
- **Smart Booking**: Intuitive court selection and real-time availability.
- **User Dashboard**: Manage profiles, view history, and track upcoming sessions.
- **Dark Mode**: Smooth transition between light and dark themes.

### 🛡️ Security & Performance
- **JWT Authentication**: Secure stateless authentication.
- **Role-Based Access**: Specialized panels for Admin and Members.
- **Encrypted Passwords**: High-level BCrypt industrial encryption.
- **Clean Architecture**: Decoupled frontend and backend for maximum scalability.

---

## 🎨 Design System

Our new design system focuses on a energetic, sports-tech aesthetic:

- **Typography**: `Outfit` for bold headers and `Inter` for clean body text.
- **Colors**:
  - `Primary`: #4834d4 (Vibrant Purple)
  - `Secondary`: #eb3b9e (Energetic Pink)
  - `Success`: #20bf6b (Padel Green)
- **Effects**: Backdrop-blur (Glassmorphism), floating animations, and cubic-bezier transitions.

---

## 🛠️ Technology Stack

### Backend
- **Java 17** & **Spring Boot 3**
- **Spring Security** (JWT Authentication)
- **Spring Data JPA** (Hibernate)
- **MySQL** / **H2 Database**
- **Maven** for dependency management

### Frontend
- **Angular 18** (Standalone Components)
- **RxJS** for reactive state management
- **Bootstrap 5** & **FontAwesome 6**
- **SweetAlert2** for premium notifications
- **CSS3 Variables** & **Animations**

---

## 🚀 Getting Started

### Prerequisites
- JDK 17+
- Node.js 20+
- MySQL Server

### 1. Database Setup
Ensure MySQL is running and create a database named `padel_db`. Update credentials in `backend/src/main/resources/application.properties`.

### 2. Run Backend
```bash
cd backend
mvn spring-boot:run
```
The server will start on `http://localhost:8081`.

### 3. Run Frontend
```bash
cd frontend
npm install
npm run start
```
Access the application at `http://localhost:4200`.

---

## 🧑‍💻 Default Credentials
- **Admin**: `admin@padel.com` / `admin123`
- **Member**: Open registration available in the UI.

---

## 🎨 Visual Preview

The application features a unique **Glassmorphism Navbar** and specialized **Premium Auth Gates** (Login/Register) with dynamic background blobs.

---

*Developed with ❤️ as a 5ème Sesame Mini-Projet.*
