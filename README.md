# My Portfolio Website

A personal portfolio website built using HTML, CSS, and JavaScript to showcase my skills, projects, and learning journey in Computer Science / Engineering.

## 🌐 Live Website

Visit my portfolio: [Click Here](https://shreshta328.github.io/My-portfolio/)

## ✨ Features

- Responsive design for desktop and mobile devices
- About Me section
- Skills and Projects sections
- Contact form with validation
- Dark mode with saved theme preference
- Typing animation
- Scroll-to-top button
- Backend integration for contact form submissions
- SQLite database to store contact messages
- Protected API endpoint for viewing saved messages

## 🛠️ Technologies Used

**Frontend:**
- HTML
- CSS
- JavaScript

**Backend:**
- Node.js
- Express.js
- SQLite
- REST API

**Tools:**
- Visual Studio Code
- Git and GitHub
- GitHub Pages

## 📁 Project Structure

```text
My-portfolio/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── .gitignore
│
└── backend/
    ├── database.js
    ├── server.js
    ├── viewMessages.js
    ├── package.json
    └── package-lock.json
```

## 🚀 Running the Project Locally

### 1. Frontend

Open `index.html` using VS Code Live Server.

### 2. Backend

Open a terminal in the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder and configure your private admin key:

```env
ADMIN_KEY=your_private_key
```

Start the backend:

```bash
npm start
```

The backend runs at:

`http://localhost:3000`

**Note:** The backend and database currently run locally. GitHub Pages hosts the static frontend only.

## 🔒 Security Notes

- Private environment variables are stored in `.env`.
- `.env` and database files are excluded using `.gitignore`.
- The messages endpoint requires an admin key.
- Never publish private keys or database files.

## ❤️ Acknowledgement

Built with love using HTML, CSS, JavaScript, Node.js, Express.js, and SQLite.
