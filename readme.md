🤖 AI-Based Customer Support Ticketing System

📌 Overview

This project is a smart customer support ticketing system that uses AI to automatically classify user queries. It helps organizations manage support requests efficiently by categorizing tickets and displaying them in a structured dashboard.

---

🚀 Features

- 📝 Create support tickets
- 🤖 AI-based automatic ticket classification
- 📊 View all tickets in a dashboard
- ⚡ Real-time API integration
- 🌐 Full-stack web application

---

🛠️ Tech Stack

- Frontend: Next.js
- Backend: Node.js + Express
- Database: MongoDB
- AI Service: Python (Flask)

---

📂 Project Structure

ai-ticket-system/
│
├── backend/        # Node.js API
├── frontend/       # Next.js UI
├── ai-service/     # Python AI service
└── README.md

---

⚙️ Setup Instructions

1️⃣ Clone the Repository

git clone https://github.com/YOUR_USERNAME/ai-ticket-system.git
cd ai-ticket-system

---

2️⃣ Start Backend Server

cd backend
npm install
node server.js

---

3️⃣ Start Frontend

cd frontend/frontend
npm install
npm run dev

---

4️⃣ Start AI Service

cd ai-service
pip install flask
python app.py

---

🌐 Application URLs

- Frontend → http://localhost:3000
- Backend → http://localhost:4000
- AI Service → http://127.0.0.1:5000

---

🧠 How It Works

1. User submits a ticket (title + description)
2. Backend sends description to AI service
3. AI model classifies the ticket (e.g., Technical, Billing)
4. Ticket is stored in MongoDB
5. Frontend displays all tickets with categories

---

📸 Screenshots


<img width="1345" height="647" alt="112" src="https://github.com/user-attachments/assets/5fd5b232-3e2e-44b7-9b41-8e33a9b643d0" />

---

👨‍💻 Author

Durvesh Shelke

---

⭐ Future Improvements

- User authentication system
- Admin dashboard
- SLA tracking
- Email notifications
- Advanced AI model

---
