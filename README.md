# Security Awareness Platform

A modern, full-stack web application to promote cybersecurity awareness through interactive quizzes, educational content, and real-world threat simulations. Built with SolidJS (frontend), Express.js (backend), and SQLite (database).

## Features
- User authentication (JWT-based)
- Interactive quizzes on malware, phishing, passwords, and physical security
- File and URL scanning using the VirusTotal API
- Leaderboard and badge system
- Multi-language support
- Theming and accessibility options

## Project Structure

### Folder Overview

- **src/client/**: Contains all frontend code for the application, built with SolidJS. This includes UI components, pages, context providers, data for quizzes, API service logic, and utility functions. The client folder is responsible for rendering the user interface, handling user interactions, and communicating with the backend server via API calls.

- **src/server/**: Contains all backend code for the application, built with Express.js. This includes the main server app, database logic, API route handlers, middleware for authentication and validation, and controllers for handling business logic. The server folder is responsible for user authentication, quiz management, file and URL scanning, and serving API endpoints to the frontend.

```
security-awareness/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.cjs
├── vite.config.js
├── README.md
├── public/ assets/ fonts/
├── src/
│   ├── App.jsx
│   ├── index.css
│   ├── index.jsx
│   ├── client/
│   │   ├── components/
│   │   │   ├── FileScanner.jsx
│   │   │   ├── URLScanner.jsx
│   │   │   ├── index.js
│   │   │   ├── features/
│   │   │   ├── layout/ sections/ ui/
│   │   ├── context/ data/ pages/ services/ store/ utils/
│   └── server/ controllers/ middleware/ routes/ utils/
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm

### Installation
1. Clone the repository:
   ```sh
   git clone <repo-url>
   cd security-awareness
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Set up environment variables:
   - Copy `.env.example` to `.env` and fill in required values (API keys, secrets, etc).
   - **Do not commit sensitive keys.**

### Development
- Start the development server:
  ```sh
  npm run dev:server
  ```
- The app will be available at `http://localhost:5000` (or the port set in your config).

### Build
- To build the frontend for production:
  ```sh
  npm run build
  ```


## Scripts
- `npm run dev:server` - Start backend and frontend in development mode
- `npm run build` - Build frontend for production
- `npm start` - Start frontend only

## License
- Application code: MIT
- Fonts: [SIL Open Font License 1.1](public/fonts/OFL.txt)

## Security Notice
- **Never commit real API keys, secrets, or database files.**
- Sensitive files are listed in `.gitignore`.

## Acknowledgements
- [SolidJS](https://www.solidjs.com/)
- [Express.js](https://expressjs.com/)
- [VirusTotal](https://www.virustotal.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---
