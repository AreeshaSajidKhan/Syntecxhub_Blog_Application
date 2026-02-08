✍️ Blogger — Full-Stack MERN Blog Application

🚀 Blogger is a full-stack blog platform built with a React + Vite + Tailwind frontend and an Express + MongoDB backend.
It supports secure authentication, creating and managing blogs, image uploads, comments, and likes — all wrapped in a modern, responsive UI.

This project reflects real-world MERN development practices including REST APIs, JWT authentication, protected routes, and frontend–backend integration.

🌟 Overview

Blogger allows users to register, log in, and publish blogs with cover images. Only authenticated users can create or manage content, while blogs remain publicly readable. The application is designed with scalability and clean separation of concerns in mind.

Images are handled through Cloudinary, authentication through JWT, and data persistence through MongoDB.

✨ Features

🔐 Authentication & Security

User registration and login

JWT-based authentication

Protected routes for blog actions

Persistent login using localStorage

📝 Blog Management

Create, update, and delete blogs

Owner/admin-protected operations

Blog categories and tags

Rich text content support

🖼 Media Uploads

Upload blog cover images

Cloudinary integration

Secure multipart/form-data handling

💬 Engagement

Comment on blogs

Like / unlike blogs

View author information

🎨 UI & Experience

Responsive design

Clean and modern layout

Smooth navigation and feedback

🏗 Project Structure

Frontend/ — React application built with Vite and Tailwind CSS

Backend/ — Express.js API server with MongoDB

🚀 Getting Started
🔧 Backend Setup

From the project root:

cd Backend
npm install


Create a .env file inside Backend/:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret


Run the backend server:

npm run dev


The API will run at:

http://localhost:5000

🎨 Frontend Setup

From the project root:

cd Frontend
npm install


Create a .env file inside Frontend/:

VITE_API_URL=http://localhost:5000/api


Run the frontend:

npm run dev


The app will be available at:

http://localhost:5173

📡 API Overview

Base URL: /api

🔐 Authentication

POST /api/auth/register — Register a new user

POST /api/auth/login — Login and receive JWT

GET /api/auth/profile — Get current user (protected)

📝 Blogs

GET /api/blogs — Fetch all blogs

GET /api/blogs/:id — Fetch blog by ID

POST /api/blogs — Create a blog (protected)

PUT /api/blogs/:id — Update blog (protected, owner/admin)

DELETE /api/blogs/:id — Delete blog (protected, owner/admin)

POST /api/blogs/:id/comments — Add comment (protected)

POST /api/blogs/:id/like — Like / unlike blog (protected)

📜 Scripts
Backend ⚙️

npm run dev — Start development server with nodemon

npm start — Start production server

Frontend 🎨

npm run dev — Start Vite dev server

npm run build — Build for production

npm run preview — Preview production build

📝 Notes

MongoDB must be accessible via MONGO_URI

Cloudinary credentials are required for image uploads

JWT token is stored on the client for authenticated requests

🛠 Technical Stack Summary
Frontend 🎨

React

Vite

TypeScript

Tailwind CSS

Axios

Backend ⚙️

Node.js

Express.js

MongoDB

Mongoose

Authentication & Media 🔐☁️

JSON Web Tokens (JWT)

Cloudinary

Multer

