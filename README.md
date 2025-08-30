# 📊 Student Performance Dashboard

> A comprehensive full-stack web application for tracking and analyzing student academic performance, attendance, and generating actionable insights for educators.

[![Made with React](https://img.shields.io/badge/Made%20with-React-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=flat-square&logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=flat-square&logo=mongodb)](https://mongodb.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

## 🌟 Features

### 📈 **Analytics Dashboard**
- Real-time KPI tracking (Average scores, Pass/Fail rates, Attendance metrics)
- Interactive charts and visualizations
- Performance trend analysis
- At-risk student identification

### 👥 **Student Management**
- Complete CRUD operations for student records
- Advanced search and filtering capabilities
- Bulk data import via CSV upload
- Student profile management

### 📝 **Marks Management**
- Subject-wise marks entry and tracking
- Grade calculation and analysis
- Performance comparison tools
- Historical data visualization

### 📅 **Attendance Tracking**
- Quick attendance marking interface
- Calendar view for attendance patterns
- Absence tracking and alerts
- Attendance percentage calculations

### 🔍 **Smart Analytics**
- Weak subject identification (< 40% average)
- At-risk student alerts (< 75% attendance)
- Performance improvement suggestions
- Custom reporting tools


### Dashboard Overview

*Main dashboard showing key performance indicators and analytics*

### Student Management
*Student CRUD operations with search and filter functionality*

### Performance Analytics
*Detailed charts and performance trend analysis*

### Marks Entry
*Subject-wise marks entry and management interface*

### Attendance Tracking
*Quick attendance marking and calendar view*

## 🚀 Tech Stack

### **Frontend**
- ⚛️ **React 18** - Modern UI library with hooks
- ⚡ **Vite** - Lightning-fast development server
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 📊 **Recharts** - Responsive charts library
- 🧭 **React Router v6** - Client-side routing
- 🔗 **Axios** - HTTP client for API calls

### **Backend**
- 🟢 **Node.js** - JavaScript runtime
- 🚂 **Express.js** - Web application framework
- 🍃 **MongoDB** - NoSQL database
- 🗄️ **Mongoose** - MongoDB object modeling
- 🔐 **JWT** - Authentication tokens
- 📄 **Multer** - File upload handling
- 📊 **Papa Parse** - CSV processing

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (or local MongoDB)
- Git

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/student-performance-dashboard.git
cd student-performance-dashboard
```

### 2️⃣ Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in backend directory:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

Start the backend server:
```bash
# For development with auto-restart
npm run dev

# OR for production
npm start
```

### 3️⃣ Frontend Setup
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
# For development with hot reload
npm run dev

# OR to build for production
npm run build
npm run preview
```

### 4️⃣ Access the Application
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000

## 📁 Project Structure

```
student-performance-dashboard/
├── 📂 backend/
│   ├── 📂 models/
│   │   ├── Student.js
│   │   ├── Marks.js
│   │   └── Attendance.js
│   ├── 📂 routes/
│   │   ├── students.js
│   │   ├── marks.js
│   │   ├── attendance.js
│   │   └── analytics.js
│   ├── 📂 middleware/
│   │   └── auth.js
│   ├── 📂 uploads/
│   ├── server.js
│   └── package.json
├── 📂 frontend/
│   ├── 📂 src/
│   │   ├── 📂 components/
│   │   │   ├── Dashboard/
│   │   │   ├── Students/
│   │   │   ├── Marks/
│   │   │   ├── Attendance/
│   │   │   └── Charts/
│   │   ├── 📂 pages/
│   │   ├── 📂 utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── 📂 screenshots/
└── README.md
```

## 🔧 API Endpoints

### **Students**
- `GET /api/students` - Get all students
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### **Marks**
- `GET /api/marks` - Get all marks
- `POST /api/marks` - Add new marks
- `PUT /api/marks/:id` - Update marks
- `DELETE /api/marks/:id` - Delete marks
- `POST /api/marks/upload` - Bulk upload via CSV

### **Attendance**
- `GET /api/attendance` - Get attendance records
- `POST /api/attendance` - Mark attendance
- `PUT /api/attendance/:id` - Update attendance
- `DELETE /api/attendance/:id` - Delete attendance record

### **Analytics**
- `GET /api/analytics/dashboard` - Dashboard KPIs
- `GET /api/analytics/performance` - Performance trends
- `GET /api/analytics/subjects` - Subject-wise analysis

## 📊 Key Features

### **Dashboard Metrics**
- 🎯 Average Class Performance
- 📈 Pass/Fail Percentage
- 🏆 Top Performing Students
- 📅 Overall Attendance Rate

### **Analytics Capabilities**
- 📉 Performance trend analysis
- 🎨 Subject-wise performance charts
- ⚠️ At-risk student identification
- 📋 Custom report generation

### **Data Management**
- 📤 CSV bulk upload for marks
- 🔍 Advanced search and filtering
- 📱 Responsive design for mobile access
- 💾 Data export functionality

## 🤝 Contributing

1. **Fork** the repository
2. **Create** your feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

## 📝 Development Roadmap

### ✅ **Completed Features**
- [x] Student CRUD operations
- [x] Marks entry and management
- [x] Attendance tracking
- [x] Dashboard with analytics
- [x] CSV upload functionality

### 🔄 **In Progress**
- [ ] Advanced filtering options
- [ ] Email notification system
- [ ] Mobile app optimization

### 🎯 **Planned Features**
- [ ] Role-based access control
- [ ] Advanced reporting tools
- [ ] Parent portal integration
- [ ] SMS notification system
- [ ] Automated grade calculations

## 🐛 Known Issues

- CSV upload currently supports only specific format
- Mobile responsiveness needs optimization for tablets
- Real-time updates require manual refresh

## 📞 Support & Contact

- 📧 **Email:** bhavyachowdarybellamkonda2730@gmail.com
- 💬 **Issues:** [GitHub Issues](https://github.com/Bhavya2730/student-performance-dashboard/issues)
- 📖 **Documentation:** [Wiki](https://github.com/Bhavya2730/student-performance-dashboard/wiki)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built as part of educational technology initiative
- Thanks to all contributors and testers
- Special thanks to the education community for feedback

---

## 🚀 Quick Start Guide

1. **Clone & Install**
   ```bash
   git clone https://github.com/Bhavya2730/student-performance-dashboard.git
   cd student-performance-dashboard
   ```

2. **Backend Setup**
   ```bash
   cd backend && npm install
   # Add your .env file
   npm run dev     # Development with auto-restart
   # OR npm start   # Production mode
   ```

3. **Frontend Setup**
   ```bash
   cd frontend && npm install
   npm run dev     # Development with hot reload
   # OR npm run build && npm run preview   # Production build
   ```

4. **Start Using!** 🎉
   - Navigate to `http://localhost:5173`
   - Create your first student record
   - Add some marks and attendance data
   - Explore the analytics dashboard

---

<div align="center">

**⭐ Star this repo if you found it helpful!**

Made with ❤️ for educators and students

</div>
