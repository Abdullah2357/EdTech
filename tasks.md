# EdTech Platform Project Roadmap (Udemy Clone)

This document outlines the detailed tasks for building a full-stack EdTech platform using **React**, **Node.js/Express**, and **MongoDB**.

## Phase 1: Project Setup & Architecture
- [ ] **1.1 Backend Initialization:** Setup Node.js environment, install necessary packages (express, mongoose, dotenv, cors, helmet).
- [ ] **1.2 Frontend Initialization:** Setup React project using Vite with TypeScript (for better maintainability), install core libraries (axios, react-router-dom, tailwindcss).
- [ ] **1.3 Database Configuration:** Setup MongoDB Atlas or local MongoDB instance and define the connection logic in the backend.
- [ ] **1.4 Project Structure:** Organize folders for models, controllers, routes, and middleware in the backend; components, pages, hooks, and services in the frontend.

## Phase 2: Authentication & User Management
- [ ] **2.1 Database Schemas:** Create User Schema (Name, Email, Password, Role [Student/Instructor/Admin], Enrolled Courses).
- [ ] **2.2 JWT Authentication:** Implement Register and Login logic with password hashing (bcrypt) and JSON Web Tokens (JWT).
- [ ] **2.3 Authorization Middleware:** Create logic to protect routes based on user roles (e.g., only Instructors can create courses).
- [ ] **2.4 User Profiles:** Frontend pages for users to view and update their profile information.

## Phase 3: Course Management (Instructor Focus)
- [ ] **3.1 Course Schema:** Design schema for Courses (Title, Description, Price, Thumbnail, Category, Instructor ID, Lessons).
- [ ] **3.2 Content Upload Logic:** Backend routes for creating/editing courses and uploading media (integrating with Cloudinary or AWS S3 for video/image storage).
- [ ] **3.3 Instructor Dashboard:** A UI for instructors to see their published courses, student counts, and revenue.
- [ ] **3.4 Curriculum Builder:** A drag-and-drop or simple list interface for instructors to add sections and lessons (videos/PDFs) to a course.

## Phase 4: Course Discovery & Browsing (Student Focus)
- [ ] **4.1 Course Catalog:** Landing page displaying featured and latest courses with filtering by category and search functionality.
- [ ] **4.2 Course Detail Page:** Informational page showing course description, instructor info, price, and curriculum preview.
- [ ] **4.3 Search Implementation:** Backend API for fuzzy search on course titles and descriptions.

## Phase 5: Enrollment & Payment Integration
- [ ] **5.1 Shopping Cart:** Logic for students to add multiple courses to a cart before checkout.
- [ ] **5.2 Payment Gateway:** Integrate Stripe or PayPal API to handle secure transactions.
- [ ] **5.3 Order History:** Backend schema and UI to track student purchases and successful enrollments.
- [ ] **5.4 Enrollment Logic:** Automatically add the course to the student's "My Courses" list upon successful payment.

## Phase 6: Learning Experience
- [ ] **6.1 Video Player Integration:** Custom or library-based player (like ReactPlayer) to stream course content.
- [ ] **6.2 Progress Tracking:** Database logic to save which lessons a student has completed.
- [ ] **6.3 Course Player UI:** A focused view for students to watch videos, navigate lessons, and download resources.

## Phase 7: Reviews, Ratings & Social
- [ ] **7.1 Review System:** Schema for reviews linked to specific courses and users; logic to calculate average ratings.
- [ ] **7.2 Discussion Forum:** Simple Q&A section for each course where students can ask questions and instructors can reply.

## Phase 8: Admin & Platform Management
- [ ] **8.1 Admin Dashboard:** Overview of platform statistics (total users, total revenue, course approvals).
- [ ] **8.2 Content Moderation:** Ability for admins to approve, reject, or remove courses that violate platform policies.

## Phase 9: Deployment & Final Polish
- [ ] **9.1 Error Handling & Validation:** Robust validation on both frontend (Formik/Yup) and backend (Joi/Zod).
- [ ] **9.2 Responsive Design:** Ensure the platform looks great on mobile, tablet, and desktop.
- [ ] **9.3 Deployment:** Deploy backend to a platform like Render/Heroku and frontend to Vercel/Netlify.
