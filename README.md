# Student Help Server - Complete Full-Stack Platform

A professional full-stack platform connecting students with academic help services.

## Features

- 🔐 Secure authentication with JWT
- 📝 Order management system
- 💰 Payment integration (Stripe)
- 📊 Admin dashboard
- 🔍 Real-time search
- ⭐ Rating & review system
- 📱 Responsive design

## Tech Stack

**Backend:**
- Node.js + Express
- MongoDB
- JWT Authentication
- Bcrypt for password hashing

**Frontend:**
- React + Vite
- Tailwind CSS
- Axios for API calls
- React Router

## Getting Started

### Backend Setup

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

## Project Structure

```
student-help-serve/
├── server/                 # Backend
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── controllers/
│   └── server.js
├── client/                 # Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## License

MIT
