# Full Stack Authentication & Role-Based Access Control (RBAC)

## Overview

This project demonstrates a **full-stack authentication system** using **Spring Boot**, **JSON Web Token (JWT)**, and **Role-Based Access Control (RBAC)**.

Users can:

* Register an account
* Login with credentials
* Receive a JWT token
* Access role-specific dashboard content (USER / ADMIN)

The system includes **secure password encryption**, **JWT-based authentication**, and **role-based authorization**.

---

## Tech Stack

### Backend

* Spring Boot
* Spring Security
* Hibernate
* Apache Maven
* H2 Database
* JJWT

### Frontend

* React
* Axios
* Tailwind CSS

---

## Project Structure

```
project-root
│
├── backend
│   ├── controller
│   ├── service
│   ├── entity
│   ├── repository
│   ├── security
│   └── config
│
├── frontend
│   ├── pages
│   ├── api
│   └── components
│
└── README.md
```

---

## Backend Setup

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/your-repository.git
cd your-repository
```

### 2. Open Project

Open the project in:

* Eclipse IDE
  or
* IntelliJ IDEA

### 3. Install Dependencies

Maven will automatically download dependencies.

Or run:

```bash
mvn clean install
```

### 4. Run Spring Boot Application

```bash
mvn spring-boot:run
```

Or run the `Application.java` main class from your IDE.

Backend will start on:

```
http://localhost:8080
```

---

## Database

This project uses **H2 Database**.

H2 Console:

```
http://localhost:8080/h2-console
```

Default configuration:

```
JDBC URL: jdbc:h2:mem:testdb
Username: sa
Password: (empty)
```

---

## API Endpoints

### Register User

```
POST /auth/register
```

Request:

```json
{
  "name": "Yogesh",
  "email": "yogesh@example.com",
  "password": "123456",
  "role": "USER"
}
```

Response:

```json
{
  "token": "jwt_token_here",
  "role": "USER"
}
```

---

### Login User

```
POST /auth/login
```

Request:

```json
{
  "email": "yogesh@example.com",
  "password": "123456"
}
```

Response:

```json
{
  "token": "jwt_token_here",
  "role": "USER"
}
```

---

## Frontend Setup

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## Authentication Flow

1. User registers or logs in.
2. Backend generates a **JWT token**.
3. Token is stored in **localStorage**.
4. Frontend sends the token with API requests.
5. Backend validates the token and authorizes based on role.

---

## Role-Based Access

| Role  | Access          |
| ----- | --------------- |
| USER  | User dashboard  |
| ADMIN | Admin dashboard |

---

## Security Features

* Password hashing using **BCrypt**
* JWT authentication
* Spring Security protection
* Role-based authorization

---

## Author

**Yogesh Pawar**

BCA Graduate
Java Backend Developer
Location: Maharashtra, India

---
