ChatApp with URL Shortener
Overview

This project is a full-stack real-time chat application combined with a URL shortener feature. It is built using the MERN stack (MongoDB, Express.js, React, Node.js) and is designed to demonstrate modern web development practices, real-time communication, and scalable backend architecture.

The application allows users to authenticate securely, chat in real-time, manage contacts, and generate shortened URLs.

Features

Authentication
User registration and login
JWT-based authentication
Secure password handling

Real-Time Chat
One-to-one messaging
Real-time updates using WebSockets
User-friendly chat interface
Online/offline user status

UI/UX
Responsive design for desktop, tablet, and mobile
Clean and modern interface
Sidebar navigation (Chats, Friend Requests, etc.)
Separate pages/components for better structure

URL Shortener
Generate short URLs
Redirect to original URLs
Store and manage shortened links
Additional Features
Friend request system
Modular component-based frontend
Scalable backend structure

Tech Stack

Frontend
React (Create React App)
JavaScript / TypeScript (in progress)
CSS / Tailwind (if used)

Backend
Node.js
Express.js
Database
MongoDB (with MongoDB Compass)
Other Tools
JWT (Authentication)
Nodemon (Development server)
REST APIs
WebSockets (for real-time chat)

Project Structure
ChatApp/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
└── README.md

Installation and Setup
Prerequisites
Node.js installed
MongoDB installed or MongoDB Atlas account
Clone Repository
git clone https://github.com/hanish-04/chatapp.git
cd chatapp

Backend Setup
cd backend
npm install
npm run dev

Frontend Setup
cd frontend
npm install
npm start
Environment Variables

Create a .env file in the backend folder and add:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
