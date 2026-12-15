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


## AI-Assisted Development (Code0)

Code0 was used as an AI development assistant to understand the existing codebase, review implementation logic, identify potential issues, and improve code quality. Its suggestions were reviewed and independently checked before being accepted.

### Activity 1: Understanding Project Architecture

- **Task:** Analyzed the overall MERN application architecture, including frontend, backend, API routes, controllers, models, and database connectivity.
- **How Code0 helped:** Helped explain how different components of the application interact with each other.
- **Independent verification:** Reviewed the project folder structure, Express routes, controllers, and MongoDB connection configuration.
- **Outcome:** Improved understanding of the application's overall architecture and request flow.

### Activity 2: Reviewing Backend API Implementation

- **Task:** Reviewed Express API routes and controller logic.
- **How Code0 helped:** Helped explain API responsibilities, request handling, and communication between routes and controllers.
- **Independent verification:** Compared the suggestions with the actual route and controller implementations.
- **Outcome:** Improved understanding of backend API organization and functionality.

### Activity 3: Reviewing Database Models

- **Task:** Examined MongoDB schemas and Mongoose models.
- **How Code0 helped:** Helped understand how application data is structured and stored.
- **Independent verification:** Checked the model definitions and their usage in backend controllers.
- **Outcome:** Improved understanding of database structure and data relationships.

### Activity 4: Debugging and Error Analysis

- **Task:** Reviewed application configuration and runtime errors.
- **How Code0 helped:** Assisted in understanding potential configuration issues involving environment variables, database connectivity, and API integration.
- **Independent verification:** Checked environment variable names, MongoDB connection configuration, and application startup logs.
- **Outcome:** Improved understanding of configuration management and debugging.

### Activity 5: Code Quality and Maintainability

- **Task:** Reviewed the project organization and code structure.
- **How Code0 helped:** Provided suggestions for improving code readability, organization, and maintainability.
- **Independent verification:** Reviewed the existing implementation and evaluated suggestions before applying any changes.
- **Outcome:** Better understanding of maintainable MERN application development.

