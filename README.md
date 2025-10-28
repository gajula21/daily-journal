# Daily Journal with AI Sentiment Analysis 📔

A full-stack journaling application that automatically analyzes emotional tone using Google Gemini AI and provides beautiful mood visualizations and insights over time.

## 🚀 Features

### Core Functionality

- **User Authentication**: Secure signup/login with JWT tokens and password hashing
- **Journal Entry Management**: Full CRUD operations (Create, Read, Update, Delete)
- **AI Sentiment Analysis**: Automatic mood detection using Google Gemini AI
  - Mood classification: Positive, Neutral, or Negative
  - Sentiment score: -10 to +10 scale
  - Emotional summary: AI-generated insights
- **Mood Visualization**: Interactive charts showing trends and distribution
- **Analytics Dashboard**: Statistics and insights for mood tracking
- **Filtering & Search**: Filter entries by mood, date, and tags
- **Modern UI/UX**: Responsive design with dark/light theme toggle

### Technical Stack

**Backend:**

- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Google Gemini AI integration
- bcrypt for password hashing
- Helmet for security
- Rate limiting

**Frontend:**

- React 19
- React Router DOM
- Chart.js for visualizations
- Context API for state management
- Tailwind CSS (CDN)

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (installed locally or use MongoDB Atlas)
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## 🔧 Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd daily-journal
```

### 2. Backend Setup

```bash
cd backend
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/daily-journal
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
GOOGLE_GEMINI_API_KEY=your-google-gemini-api-key
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

The app will open at `http://localhost:3000`

### 4. Configure API URL (Optional)

If your backend is running on a different port or URL, create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🎯 Usage

1. **Sign Up**: Create a new account with username, email, and password
2. **Login**: Sign in with your credentials
3. **Create Entry**: Click "New Entry" and write about your day
4. **View Analysis**: Your entry is automatically analyzed by AI for sentiment
5. **See Insights**: Check the dashboard for mood trends and statistics
6. **Filter Entries**: Use filters to view entries by mood
7. **Manage Entries**: Edit or delete your journal entries
8. **Toggle Theme**: Switch between light and dark mode

## 📊 API Endpoints

### Authentication

- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login

### Journal Entries

- `GET /api/journal` - Get all entries (with optional filters)
- `GET /api/journal/:id` - Get single entry
- `POST /api/journal` - Create new entry
- `PUT /api/journal/:id` - Update entry
- `DELETE /api/journal/:id` - Delete entry

### Analytics

- `GET /api/analytics/dashboard` - Get dashboard statistics
- `GET /api/analytics/insights` - Get insights by period

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Rate limiting
- Helmet.js for security headers
- CORS configuration

## 📦 Project Structure

```
daily-journal/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── JournalEntry.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── journal.js
│   │   └── analytics.js
│   ├── middleware/
│   │   └── auth.js
│   ├── services/
│   │   └── sentimentAnalysis.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── Login.js
│   │   │   │   └── Signup.js
│   │   │   ├── Dashboard.js
│   │   │   ├── AllEntries.js
│   │   │   ├── EntryList.js
│   │   │   ├── JournalEntryModal.js
│   │   │   ├── Layout.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   └── package.json
└── README.md
```

## 🎨 Screenshots

### Dashboard

- View mood statistics and trends
- Interactive charts for 30-day mood analysis
- Quick stats: Total entries, weekly entries, average sentiment, dominant mood

### Journal Entries

- Create, edit, and delete entries
- Automatic mood detection
- Tag organization
- Sentiment scores
- AI-generated emotional summaries

## 🛠️ Development

### Backend

```bash
cd backend
npm run dev  # Start with nodemon (auto-reload)
```

### Frontend

```bash
cd frontend
npm start  # Start React dev server
```

## 🧪 Testing

To test the application:

1. Sign up with a new account
2. Create journal entries with different emotional tones
3. View the dashboard to see sentiment analysis results
4. Try filtering entries by mood
5. Edit and delete entries

## 📝 License

MIT

## 🙏 Credits

Built with:

- [Google Gemini AI](https://ai.google.dev/)
- [React](https://reactjs.org/)
- [Express](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Chart.js](https://www.chartjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.

---

Made with ❤️ for better emotional well-being
