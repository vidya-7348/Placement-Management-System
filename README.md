# Placement Management System

## Project Overview

The Placement Management System is a Java Full Stack web application developed to simplify and manage the campus placement process.

The application provides separate functionalities for Students and Administrators. Students can register, manage their profiles, view available job opportunities, and apply for eligible jobs. Administrators can manage students, companies, job postings, and applications.

The frontend communicates with the backend through RESTful APIs.

## Technologies Used

### Backend
- Java 21
- Spring Boot
- Spring MVC
- Spring Security
- Spring Data JPA
- Hibernate ORM
- RESTful Web Services
- JWT Authentication
- Maven

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API

### Database
- MySQL

### Development Tools
- Eclipse IDE
- MySQL Workbench
- Git
- GitHub

## Key Features

### Student Module
- Student Registration and Login
- JWT-based Authentication
- Student Profile Creation and Management
- View Available Jobs
- Search Job Opportunities
- Apply for Jobs
- Eligibility Validation
- Duplicate Application Prevention
- View Applied Jobs
- Track Application Status

### Admin Module
- Admin Login
- Admin Dashboard
- Manage Student Records
- Manage Companies
- Manage Job Postings
- View All Applications
- Update Application Status
- Delete Applications

## RESTful API Development

The application uses RESTful Web Services to enable communication between the frontend and backend.

### REST API Concepts Implemented
- REST API architecture
- HTTP methods such as GET, POST, PUT, and DELETE
- Request and Response handling
- JSON data exchange
- Spring Boot REST Controllers
- Request mapping using annotations
- ResponseEntity for HTTP responses
- HTTP status codes
- JWT authentication for secured API endpoints
- Role-based access control

### API Endpoints

#### User APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a new user |
| POST | `/users/login` | Authenticate user |

#### Student APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/students/add` | Create student profile |
| GET | `/students/all` | Get all students |
| GET | `/students/{studentId}` | Get student by ID |
| GET | `/students/my-profile` | Get logged-in student's profile |
| PUT | `/students/update/{studentId}` | Update student profile |
| DELETE | `/students/delete/{studentId}` | Delete student profile |

#### Application APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/applications/apply` | Apply for a job |
| GET | `/applications/all` | Get all applications |
| GET | `/applications/my-applications` | Get logged-in student's applications |
| GET | `/applications/{applicationId}` | Get application by ID |
| PUT | `/applications/update-status/{applicationId}` | Update application status |
| DELETE | `/applications/delete/{applicationId}` | Delete an application |

*Note: Secured endpoints require appropriate authentication and authorization. Application status is supplied as a request parameter.*

## Security Implementation

- Spring Security for application security.
- JWT (JSON Web Token) for authentication.
- BCrypt password encryption.
- Role-based authorization for ADMIN and STUDENT.
- Stateless session management.
- Protected REST API endpoints.

## Database Design

The application uses MySQL as its relational database.

The main entities include:

- User
- Student
- Company
- Job
- Application

Spring Data JPA and Hibernate are used for database operations and entity relationship mapping.

## Application Workflow

1. Students register and log in.
2. Students create their profiles.
3. Administrators add companies and job opportunities.
4. Students view and search available jobs.
5. The system validates student eligibility before accepting applications.
6. Students can track their application status.
7. Administrators manage applications and update their status.

## How to Run the Project

1. Clone the GitHub repository.
2. Import the project into Eclipse IDE as an existing Maven project.
3. Create a MySQL database named `placement_management`.
4. Configure database connection details in `application.properties`.
5. Update Maven dependencies.
6. Run the Spring Boot application.
7. Open the application in your browser.

## Future Enhancements

- Resume Upload Functionality
- Email Notifications
- Placement Statistics and Reports
- Advanced Job Filtering

## Author

Developed as a Java Full Stack Development project.

## Project Status

Core Student and Admin functionalities have been implemented and tested.
