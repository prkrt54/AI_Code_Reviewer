# CodeCollab – AI-Powered Collaborative Coding Platform

![MERN Stack](https://img.shields.io/badge/MERN-Full%20Stack-green)
![React](https://img.shields.io/badge/React-Frontend-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green?logo=node.js)
![Express.js](https://img.shields.io/badge/Express.js-Framework-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
![Socket.IO](https://img.shields.io/badge/Socket.IO-Real--Time-black?logo=socket.io)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-orange)

CodeCollab is an AI-powered collaborative coding platform that enables developers to create projects, work together in real time, write code using an interactive code editor, and receive AI-powered code reviews.

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white" />
  <img src="https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
</p>

## Live Demo

- **Frontend:** https://ai-code-reviewer-delta-one.vercel.app

## Features

- **User Authentication:** Secure user registration and login with JWT authentication.
- **Project Management:** Create projects and collaborate with multiple team members.
- **Live Code Editor:** Write and edit code through an interactive browser-based editor.
- **AI Code Review:** Get AI-powered feedback to identify bugs and improve code quality, optimization, and best practices.
- **Real-Time Collaboration:** Collaborate with team members during project development.
- **Real-Time Chat:** Communicate with team members using Socket.IO.
- **Protected Routes:** Restrict project operations and access to authenticated users.
- **Secure Socket Connections:** Authenticate Socket.IO connections using JWT.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- CSS
- React Context API

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

**AI & Real-Time Communication**
- Google Gemini API
- Socket.IO

## Project Structure

```text
CodeCollab/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── views/
│   │   └── routes/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   └── middleware/
│   └── server.js
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL

cd CodeCollab
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and configure the required environment variables for MongoDB, JWT, and Gemini API.

Start the backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## Authentication & Security

- Passwords are hashed using bcrypt.
- JWT-based authentication with token expiration.
- Protected frontend routes.
- Backend authentication middleware.
- Authenticated Socket.IO connections.
- User-specific project access.
- Logout functionality to clear the authentication session.

## How It Works

1. Users register or log in to the platform.
2. Authenticated users create projects and collaborate with team members.
3. Developers write and edit code using the interactive code editor.
4. Gemini API provides AI-powered code reviews and improvement suggestions.
5. Team members communicate through real-time chat using Socket.IO.

## Deployment

- Frontend deployed on Vercel.
- Backend deployed separately.

## Author

**Phool Kumari**

- GitHub: https://github.com/prkrt54
- LinkedIn: https://linkedin.com/in/phool-60b0762bb/

---

*Built to make collaborative coding and AI-powered code reviews easier for developers.*