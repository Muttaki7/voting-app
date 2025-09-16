# 🗳️ Realtime Polls / Voting App

A full-stack realtime polls/voting application where users can create polls, vote, and see live results instantly.  
Built with **Node.js, Express, MongoDB, Socket.IO, React (Vite)**, and **Google/Facebook login (OAuth via Passport.js)**.

---

## 🚀 Features
- Create polls with multiple options
- Vote on polls and view **live updates** (via Socket.IO)
- Google and Facebook login integration
- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React (Vite) + Socket.IO client
- Session management with secure cookies

---

## 📂 Project Structure

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/realtime-polls.git
cd realtime-polls
cd server
cp .env.example .env   # configure MongoDB & OAuth keys
npm install
npm run dev            # start server at http://localhost:4000
cd ../client
npm install
npm run dev            # start client at http://localhost:5173
PORT=4000
MONGODB_URI=mongodb://localhost:27017/realtime-polls
SESSION_SECRET=replace_with_long_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

FACEBOOK_CLIENT_ID=your_facebook_client_id
FACEBOOK_CLIENT_SECRET=your_facebook_client_secret

FRONTEND_URL=http://localhost:5173
🖥️ Usage

Start both server and client.

Open http://localhost:5173
 in your browser.

Create a poll and share the link.

Users can vote and results update in real-time.

Log in with Google/Facebook for authentication.
📌 Next Steps

Prevent duplicate votes (track by user or IP)

Deploy backend + frontend with Docker or cloud hosting

Improve UI/UX and add responsive design

Add poll expiration and advanced analytics

🛠️ Tech Stack

Backend: Node.js, Express, MongoDB, Passport.js, Socket.IO

Frontend: React, Vite, Socket.IO client

Auth: Google OAuth, Facebook OAuth

Other: dotenv, cookie-session, CORS

📝 License

MIT License © 2025
