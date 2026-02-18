
# 💄 KigehiArts Makeup Booking Web App

A full-stack web application that allows customers to browse makeup services, view sample work, book appointments, make payments, and communicate with professional makeup artists.

This platform helps streamline makeup service bookings while providing artists with a system to manage clients and showcase their work.

---

## 🚀 Features

### 👩‍💻 Customer Features
- User authentication (signup/login)
- View makeup service categories
- Browse makeup portfolio/sample work
- View pricing details
- Select preferred makeup service
- Book appointments (date & time selection)
- Online payment integration
- Real-time communication with artists

### 🎨 Artist Features
- Manage availability calendar
- Upload portfolio/sample work
- Manage bookings
- Chat with customers

### ⚙️ Admin Features
- Manage users and artists
- Manage services and pricing
- Monitor bookings and payments

---

## 🛠 Tech Stack

### Frontend
- React / Next.js
- Tailwind CSS
- Axios

### Backend
- Django / FastAPI
- REST API

### Database
- PostgreSQL

### Authentication
- Firebase Auth / JWT Authentication

### Payments
- M-Pesa Daraja API
- Stripe (optional)

### Storage
- Cloudinary / Firebase Storage

### Real-Time Chat
- Firebase Realtime Database / WebSockets

---

## 📂 Project Structure
makeup-booking-app/
│
├── frontend/ # React frontend
├── backend/ # Django/FastAPI backend
├── docs/ # Documentation
├── .env.example # Environment variables template
└── README.md


---

## ⚡ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone https://github.com/yourusername/makeup-booking-app.git
cd makeup-booking-app

2️⃣ Setup Frontend
cd frontend
npm install
npm run dev


Frontend runs on:

http://localhost:3000

3️⃣ Setup Backend
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver


Backend runs on:

http://localhost:8000

🔑 Environment Variables

Create a .env file in both frontend and backend.

Example:
DATABASE_URL=
SECRET_KEY=
MPESA_CONSUMER_KEY=
MPESA_SECRET_KEY=
STRIPE_SECRET_KEY=
CLOUDINARY_API_KEY=
FIREBASE_CONFIG=

📅 Booking Flow

User creates account

User browses makeup services

User selects service & artist

User selects date and time

User confirms booking

User makes payment (optional upfront)

Artist receives booking request

💳 Payment Integration

Supported payment methods:

M-Pesa STK Push

Card payments (Stripe)

💬 Communication System

Real-time messaging between customer and artist

Instant booking updates

Booking confirmations

📸 Screenshots

Add UI screenshots here.

/screenshots/login.png
/screenshots/services.png
/screenshots/booking.png
🔐 Security Features

Secure authentication

Protected routes

Payment verification

Encrypted user data

🚀 Deployment
Frontend

Vercel

Backend

Render / Railway / DigitalOcean

Database

Supabase / Neon PostgreSQL

🧪 Future Improvements

Ratings and reviews

AI makeup preview

SMS notifications

Loyalty rewards

Location-based artist search

👩‍💻 Author

Florence Kigehi

Software Engineer

Frontend Developer

AI & Blockchain Enthusiast

📜 License

This project is licensed under the MIT License.

⭐ Support

If you like this project, please give it a star on GitHub!


---

If you want next, I can also help you create:

✅ `.env.example` file  
✅ requirements.txt for backend  
✅ package.json dependencies list  
✅ GitHub project description  
✅ API documentation section  
✅ system architecture diagram for README  
✅ professional project pitch description  

Just tell me 🙂

