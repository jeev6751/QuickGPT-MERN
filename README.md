# QuickGPT-MERN

## Project Description

QuickGPT is a MERN stack-based AI chat application that provides users with an interface to interact with AI. It uses React for the frontend, Express and Node.js for the backend, MongoDB for data storage, and Google Gemini for AI integration.

## Technologies Used

**Frontend**
- React 19
- Vite
- React Router
- Tailwind CSS
- React Markdown

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Additional Libraries and Services**
- Google Gemini API
- ImageKit
- JSON Web Token (JWT)
- bcryptjs
- Moment.js

## Project Structure

```text
QuickGPT-MERN/
├── client/                 
├── server/
│   ├── configs/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   └── server.js
├── .gitignore
└── README.md
```

## Features

- AI-powered chat functionality
- User authentication
- Chat and message management
- Community functionality
- Credit plan management
- Simulated credit purchases
- ImageKit integration

## Backend API Routes

| Route | Purpose |
|---|---|
| `/api/user` | User-related operations |
| `/api/chat` | Chat operations |
| `/api/community` | Community operations |
| `/api/credits` | Credit plan operations |
| `/api/payment` | Credit purchase operations |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/jeev6751/QuickGPT-MERN.git
cd QuickGPT-MERN
```

### 2. Install dependencies

Frontend:

```bash
cd client
npm install
```

Backend (in another terminal):

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Use your own credentials. Never upload the actual `.env` file to GitHub.

### 4. Start the backend

```bash
cd server
npm run server
```

### 5. Start the frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL provided by Vite.

## Screenshots

Application screenshots will be added here.

## AI-Assisted Development

Code0 usage and independent verification activities will be documented here.

## Known Limitations

- Credit purchases are currently simulated. No real payment gateway processes transactions.
- Additional limitations will be documented as identified during testing.