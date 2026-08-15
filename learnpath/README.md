# LearnPath — Student Learning & Course Enrollment Platform

A full-stack course platform: instructors create and publish courses, students
browse and enroll, admins approve courses before they go live. Built as a
production-shaped reference implementation — layered backend, JWT auth,
role-based authorization, and a working React frontend.

**Stack:** React (Vite) · Spring Boot 3 · Spring Security (JWT) · MySQL · JPA/Hibernate

---

## Project layout

```
learnpath/
├── backend/     Spring Boot API (Java 17, Maven)
└── frontend/    React app (Vite)
```

## What's implemented beyond the original spec

- **JWT authentication** — passwords are BCrypt-hashed, endpoints require a
  bearer token, and roles (`STUDENT` / `INSTRUCTOR` / `ADMIN`) are enforced
  server-side via Spring Security, not just hidden in the UI.
- **Ownership checks** — an instructor can only add lessons to their own
  courses; a student can only update their own enrollment's progress. IDs are
  taken from the authenticated JWT, never trusted from request parameters.
- **Consistent error responses** — a `GlobalExceptionHandler` turns
  not-found / duplicate / forbidden / validation errors into a uniform JSON
  shape the frontend can read.
- **Two small endpoints not in the original spec's list** —
  `GET /api/instructor/course/{id}/lessons` and
  `GET /api/student/course/{id}/lessons` — needed so the UI can actually show
  lesson content, not just a lesson count.
- **Bean validation** on all request DTOs (title length, email format,
  password length, etc).

## Prerequisites

- Java 17+
- Maven 3.9+ (or use the wrapper if you add one)
- Node.js 18+
- MySQL 8+ running locally

## 1. Database

Nothing to run by hand — `spring.jpa.hibernate.ddl-auto=update` and
`createDatabaseIfNotExist=true` mean the schema is created automatically on
first boot. Just make sure a MySQL server is reachable.

## 2. Backend

```bash
cd backend

# Configure DB credentials (defaults to root/root against localhost:3306)
export DB_USERNAME=root
export DB_PASSWORD=password

# In production, also set a real secret:
export JWT_SECRET=$(openssl rand -hex 32)

mvn spring-boot:run
```

The API starts on `http://localhost:8181`.

### Key endpoints

| Method | Endpoint                                   | Auth              |
|--------|---------------------------------------------|-------------------|
| POST   | `/api/user/register`                         | Public            |
| POST   | `/api/user/login`                             | Public            |
| POST   | `/api/instructor/course`                      | INSTRUCTOR        |
| POST   | `/api/instructor/lesson?courseId=`            | INSTRUCTOR (owner)|
| GET    | `/api/instructor/courses`                     | INSTRUCTOR        |
| GET    | `/api/student/courses`                        | STUDENT           |
| POST   | `/api/student/enroll?courseId=`               | STUDENT           |
| GET    | `/api/student/enrollments`                    | STUDENT           |
| PUT    | `/api/student/progress?enrollmentId=&status=` | STUDENT (owner)   |
| GET    | `/api/admin/courses`                          | ADMIN             |
| PUT    | `/api/admin/course/{courseId}?status=`        | ADMIN             |

All authenticated requests need `Authorization: Bearer <token>`, where the
token comes from the login/register response.

## 3. Frontend

```bash
cd frontend
cp .env.example .env   # adjust VITE_API_BASE_URL if your API isn't on :8080
npm install
npm run dev
```

Opens on `http://localhost:5173`.

## Trying it out

1. Register an **INSTRUCTOR** account, create a course, add a couple of
   lessons.
2. Register an **ADMIN** account, go to Course approvals, and approve the
   course.
3. Register a **STUDENT** account, browse courses, enroll, and walk the
   enrollment through `ENROLLED → IN_PROGRESS → COMPLETED`.

## Notes for extending this

- **Passwords / secrets**: the JWT secret in `application.yml` has a
  fallback value for local dev only — always override `JWT_SECRET` outside
  your laptop.
- **Testing**: an H2 test dependency is already in `pom.xml` if you want to
  add `@SpringBootTest` / `@DataJpaTest` coverage.
- **Pagination**: course/enrollment lists currently return everything; add
  `Pageable` to the repositories if your dataset grows.
- **File uploads** (course thumbnails, video lessons) aren't implemented —
  the `Lesson.content` field is plain text, ready to swap for a richer
  content model later.
