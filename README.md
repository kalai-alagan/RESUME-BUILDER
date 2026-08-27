# Resume Builder — Professional ATS-Friendly Resume Creator

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

A complete full-stack **Resume Builder** that lets users create, preview, and download professional, ATS-friendly resumes in minutes. Designed with a polished landing page and an interactive 5-step builder with live preview and PDF export.

**Live Demo:** Open `index.html` directly or run `node server.js` and visit `http://localhost:5000`

---

## ✨ Features

### Landing Page
- Responsive hero section with floating resume mockup
- Trust logos (Amazon, Google, Microsoft, Apple, Meta)
- How It Works (3 steps), Features, and Templates gallery
- Professional / Modern / Creative template previews
- Fully responsive header + footer

### Builder SPA (Single Page Application)
- **5-Step Wizard:** Contact → Summary → Experience → Education → Skills
- **Live Preview:** Real-time resume rendering as you type
- **4 Templates:** Modern, Professional, Creative, Executive (switch via dropdown)
- **Dynamic Sections:** Add multiple work experiences and education entries
- **PDF Export:** One-click download via `html2pdf.js` (`Download PDF` button)
- **Local Persistence:** Save to browser storage
- **Form Validation** and step navigation with progress tracking

### Backend (Secure Express API)
- **Authentication:** Signup & Login with `bcrypt` password hashing + `JWT`
- **Security:** `helmet` (secure headers), `cors`, `express-rate-limit` (100 req / 15 min on auth)
- **Protected Routes:** `GET /api/user/profile` with JWT middleware
- **In-Memory Store:** Ready to swap to MongoDB via `mongoose` (commented example included)
- Environment-based configuration via `dotenv`

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | HTML5, CSS3 (`Inter` font, Font Awesome 6.4), Vanilla JavaScript (ES6) |
| **PDF** | `html2pdf.js` v0.10.1 (via CDN) |
| **Backend** | Node.js, Express 4.18, `bcrypt` 5.1, `jsonwebtoken` 9.0, `cors`, `helmet`, `express-rate-limit`, `dotenv` |
| **Database** | In-memory array (`usersDB`) — optional `mongoose` 7.6 for MongoDB |
| **Dev** | `nodemon` 3.0 |

---

## 📁 Project Structure

```
resume-builder/
├── index.html          # Landing page + Builder SPA (single file)
├── style.css           # All styles (landing, builder, preview, templates)
├── script.js           # Builder logic, step navigation, live preview, PDF export
├── server.js           # Express server + Auth API
├── package.json        # Dependencies & scripts
├── .gitignore          # node_modules, .env
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Modern browser (Chrome, Edge, Firefox)

### 1. Clone & Install

```bash
git clone https://github.com/kalai-alagan/RESUME-BUILDER.git
cd RESUME-BUILDER
npm install
```

### 2. Configure Environment (Optional)

Create a `.env` file in the project root:

```env
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
MONGO_URI=mongodb://localhost:27017/resume-builder
```

> If `.env` is not present, defaults are used (`PORT=5000`, `JWT_SECRET=super-secret-key-change-in-production`).

### 3. Run

**Frontend only (no backend):**
```bash
# Just open index.html in your browser
# Or serve via VS Code Live Server
```

**With Backend:**

```bash
# Development (auto-reload)
npm run dev

# Production
npm start
```

Visit `http://localhost:5000` or open `index.html` directly.

---

## 🔌 API Reference

Base URL: `http://localhost:5000`

### Auth

#### `POST /api/auth/signup`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Success Response `201`:**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": "1714400000000", "name": "John Doe", "email": "john@example.com" }
}
```

**Error `409`:** User already exists

#### `POST /api/auth/login`
Login an existing user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

**Success Response `200`:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": "1714400000000", "name": "John Doe", "email": "john@example.com" }
}
```

**Error `401`:** Invalid email or password

#### `GET /api/user/profile` 🔒 Protected
Requires header: `Authorization: Bearer <token>`

**Success Response `200`:**
```json
{
  "id": "1714400000000",
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Error `401/403`:** Missing or invalid token

---

## 🎨 Templates

| Template | Class | Description |
|----------|-------|-------------|
| **Modern** | `tpl-modern` | Structured, headline on top, two-tone sections |
| **Professional** | `tpl-professional` | Centered header, clean traditional layout |
| **Creative** | `tpl-creative` | Bold header, two-column layout |
| **Executive** | `tpl-executive` | Minimal, senior-level styling |

Switch templates in the preview toolbar (`#templateSelector`). The selected class is applied to `#resumeDocument`.

---

## 📸 Usage

1. Click **Build My Resume** on the landing page.
2. Fill **Contact** information (name, title, email, phone, location).
3. Proceed through **Summary → Experience → Education → Skills** using `Next` / `Back`.
4. Watch the **Live Preview** update in real-time on the right.
5. Click **Download PDF** to export via `html2pdf`.

---

## 🔒 Security Notes

- Passwords are hashed with `bcrypt` (10 salt rounds) before storage.
- JWT tokens expire in 24 hours.
- Rate limiting on `/api/auth/*` prevents brute-force attacks.
- `helmet` sets secure HTTP headers.
- For production, set a strong `JWT_SECRET` and enable MongoDB persistence (uncomment mongoose code in `server.js`).

---

## 🌐 Deployment

### Vercel / Render / Railway
1. Set environment variables (`JWT_SECRET`, `PORT`, `MONGO_URI`).
2. Build command: `npm install`
3. Start command: `npm start`

### Static Only (GitHub Pages)
- Deploy `index.html`, `style.css`, `script.js` directly — backend is optional for PDF functionality.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit: `git commit -m "feat: amazing feature"`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — free for personal and commercial use.

---

## 👤 Author

**Kalai Alagan**
- GitHub: [@kalai-alagan](https://github.com/kalai-alagan)
- Email: kalaialagan174@gmail.com
- Portfolio: See `portfolio` repository

---

> Built with ❤️ for job seekers. Create your professional resume in minutes and land your dream job faster.
