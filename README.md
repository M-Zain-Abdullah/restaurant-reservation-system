# 🍽️ Restaurant Reservation System

A modern, full-stack web application that enables customers to make table reservations online with real-time validation and seamless user experience.

![MERN Stack](https://img.shields.io/badge/Stack-MERN-green)
![React](https://img.shields.io/badge/React-19.1.1-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-brightgreen)

## 🚀 Features

### Core Functionality
- **Online Reservation System** - Customers can book tables with date and time selection
- **Real-time Form Validation** - Instant feedback on input fields
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Success Notifications** - User-friendly feedback system
- **Data Persistence** - All reservations stored in MongoDB Atlas

### User Interface
- **Modern Hero Section** - Eye-catching landing page
- **Interactive Menu Display** - Showcase restaurant offerings
- **About & Team Sections** - Build trust with customers
- **Contact Information** - Easy access to restaurant details
- **Smooth Navigation** - Intuitive user experience

## 🛠️ Tech Stack

### Frontend
- **React 19** - Latest React with modern hooks
- **Vite** - Fast build tool and development server
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Beautiful notifications
- **React Icons** - Scalable vector icons

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB Atlas** - Cloud database service
- **Mongoose** - MongoDB object modeling
- **Validator.js** - Input validation library
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
Final-project/
├── Backend/
│   ├── config/
│   │   └── config.env          # Environment variables
│   ├── controller/
│   │   └── res.js              # Reservation controller
│   ├── Database/
│   │   └── dbconnection.js     # MongoDB connection
│   ├── error/
│   │   └── error.js            # Error handling middleware
│   ├── models/
│   │   └── resschema.js        # Mongoose schema
│   ├── routes/
│   │   └── resroutes.js        # API routes
│   ├── app.js                  # Express app configuration
│   ├── server.js               # Server entry point
│   └── package.json            # Backend dependencies
│
└── Frontend/
    ├── public/                 # Static assets (images, icons)
    ├── src/
    │   ├── components/
    │   │   ├── About.jsx
    │   │   ├── Footer.jsx
    │   │   ├── HeroSection.jsx
    │   │   ├── Menu.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── Reservation.jsx  # Main booking form
    │   │   └── Team.jsx
    │   ├── pages/
    │   │   ├── home.jsx         # Main page
    │   │   ├── success.jsx      # Success page
    │   │   └── notfound.jsx     # 404 page
    │   ├── App.jsx              # Main app component
    │   └── App.css              # Styling
    └── package.json             # Frontend dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Final-project
   ```

2. **Backend Setup**
   ```bash
   cd Backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd ../Frontend
   npm install
   ```

4. **Environment Configuration**
   
   Create or update `Backend/config/config.env`:
   ```env
   PORT=4000
   frontend_url=http://localhost:5173
   mongo_url=your_mongodb_connection_string
   ```

### 🏃‍♂️ Running the Application

1. **Start the Backend Server**
   ```bash
   cd Backend
   npm run dev
   ```
   Server will run on `http://localhost:4000`

2. **Start the Frontend Development Server**
   ```bash
   cd Frontend
   npm run dev
   ```
   Application will open on `http://localhost:5173`

## 📡 API Endpoints

### Reservations
- **POST** `/api/send` - Create a new reservation
  
  **Request Body:**
  ```json
  {
    "firstname": "John",
    "lastname": "Doe",
    "email": "john.doe@example.com",
    "phone": "1234567890",
    "date": "2024-01-15",
    "time": "19:30"
  }
  ```

  **Response:**
  ```json
  {
    "success": true,
    "message": "User created successfully",
    "user": { ... }
  }
  ```

## 🔧 Data Validation

### Frontend Validation
- Required field validation
- Email format validation
- Phone number format validation
- Date and time format validation

### Backend Validation
- **Name Fields**: Alphabets only, trimmed, lowercase
- **Email**: Valid email format using validator.js
- **Phone**: International mobile phone validation
- **Time**: HH:MM format (24-hour)
- **Date**: Valid date format

## 🎨 Key Components

### Reservation Form (`Reservation.jsx`)
- Controlled form inputs with React hooks
- Real-time validation feedback
- Axios integration for API calls
- Success/error handling with toast notifications
- Navigation to success page on completion

### Database Schema (`resschema.js`)
- Mongoose schema with comprehensive validation
- Custom validators for phone and time formats
- Error handling for validation failures
- Data sanitization (trim, lowercase)

### Express Server (`app.js`)
- CORS configuration for frontend communication
- JSON parsing middleware
- Route handling for reservations
- Error handling middleware
- Database connection integration

## 🔒 Security Features

- Input sanitization and validation
- CORS protection
- Environment variable configuration
- Error handling without exposing sensitive data
- MongoDB injection protection through Mongoose

## 🚀 Deployment

### Frontend (Vite Build)
```bash
cd Frontend
npm run build
```

### Backend (Production)
```bash
cd Backend
npm start
```

### Environment Variables for Production
- Update `mongo_url` with production database
- Set appropriate `frontend_url` for deployed frontend
- Configure `PORT` for production server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**Full-Stack Developer** - Showcasing modern web development skills with the MERN stack, including:
- Frontend development with React 19 and modern JavaScript
- Backend API development with Node.js and Express
- Database design and management with MongoDB
- Form validation and user experience optimization
- Responsive web design and component architecture

---

**Built with ❤️ using the MERN Stack**
