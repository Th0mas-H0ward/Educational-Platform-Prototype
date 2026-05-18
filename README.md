🎓 Courses Management Application
A web application designed for a course management platform. This project allows users to browse, create, and manage educational courses and their authors. It includes a robust authentication and authorization system.

🛠 Tech Stack
Frontend (Client)
Core: React 18, TypeScript

Bundler: Vite

State Management: Redux Toolkit

Routing: React Router DOM

Styling: CSS Modules

Testing: Jest, React Testing Library

Backend (Server)
Framework: NestJS on top of Express

Language: TypeScript

API Documentation: Swagger UI

Database: Local file system (JSON files mock a real database)

Linting & Formatting: ESLint, Prettier, Husky + Commitlint

Testing: Jest, Supertest (E2E)

🚀 Getting Started
The project consists of two separate parts: a client and a server. You need to run both simultaneously for the application to work correctly.

1. Running the Backend
   Navigate to the backend directory:
   cd courses-app-backend

Install the dependencies:
npm install

Start the server in development mode:
npm run start:dev

The backend will run on port 4000 by default. Swagger API documentation is available at http://localhost:4000/api (or /swagger, depending on the configuration).

2. Running the Frontend
   Open a new terminal window and navigate to the frontend directory:
   cd autocode-react-template

Install the dependencies:
npm install

Start the client application:
npm run start

The application will open in your default browser at http://localhost:5173.

📂 Project Structure
src/ (Backend): Separated into functional modules (auth, authors, courses, core). Implements a RESTful API.

bd/ (Backend): Contains .json files acting as a mocked local database.

src/ (Frontend): Includes UI components, pages (e.g., CreateCourse, Login, Registration), helpers, and custom hooks.
