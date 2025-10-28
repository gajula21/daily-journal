# Quick Start Guide 🚀

Get your Daily Journal app up and running in 5 minutes!

## Prerequisites Check

- ✅ Node.js installed? (`node --version`)
- ✅ MongoDB running? (local or Atlas)
- ✅ Google Gemini API key? ([Get it here](https://makersuite.google.com/app/apikey))

## Step-by-Step Setup

### 1. Backend Setup (Terminal 1)

```bash
cd backend

# Create .env file with these variables:
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/daily-journal
JWT_SECRET=supersecretjwtkey123
GOOGLE_GEMINI_API_KEY=YOUR_API_KEY_HERE
EOF

# Install dependencies (already done if you ran npm install)
npm install

# Start the server
npm run dev
```

You should see: `🚀 Server running on port 5000`

### 2. Frontend Setup (Terminal 2)

```bash
cd frontend

# Install dependencies (already done if you ran npm install)
npm install

# Start the React app
npm start
```

The app will open at `http://localhost:3000`

### 3. First Login

1. Click "Sign up here" on the login page
2. Create an account with:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `123456`
3. Click "Sign Up"

### 4. Create Your First Entry

1. Click "+ New Entry"
2. Add a title: "First Day!"
3. Write some content (try different emotional tones to test AI!)
4. Click "Save Entry"
5. Wait for AI analysis (should take a few seconds)

### 5. Explore the Dashboard

- View your mood statistics
- See the 30-day trend chart (empty at first)
- Check sentiment score and emotional summary
- Try filtering by mood

## Troubleshooting

### "MongoDB connection error"

- Make sure MongoDB is running: `mongod` or check service status
- Verify MONGODB_URI in `.env` file

### "Cannot GET /"

- Backend is on port 5000, frontend on 3000
- Make sure both servers are running
- Check that `.env` file exists in backend folder

### "API Error" when creating entries

- Check your Google Gemini API key in `.env`
- Verify the key is valid at https://makersuite.google.com/app/apikey
- Ensure API key has proper permissions

### App shows blank page

- Open browser console (F12) to see errors
- Check if both servers are running
- Verify API_URL is correct (default: http://localhost:5000/api)

## Testing AI Sentiment Analysis

Try creating entries with different emotional tones:

**Positive Entry:**

```
Today was amazing! I got promoted and had lunch with my best friends.
Life is wonderful and I feel incredibly grateful.
```

**Negative Entry:**

```
Feeling really down today. Everything seems to be going wrong.
I'm stressed about work and feeling overwhelmed.
```

**Neutral Entry:**

```
Had a normal day at the office. Completed all my tasks.
Watched a movie in the evening and went to bed early.
```

The AI will analyze each entry and assign:

- Mood: Positive/Negative/Neutral
- Sentiment Score: -10 to +10
- Emotional Summary: Brief insight

## Next Steps

- ✅ Create more entries to see mood trends
- ✅ Try filtering by mood type
- ✅ Edit an entry and see how sentiment updates
- ✅ Toggle dark/light theme
- ✅ Explore the analytics dashboard

## Need Help?

Check out:

- `backend/SETUP.md` for backend configuration details
- `README.md` for full documentation
- Create an issue on GitHub for bugs

Happy journaling! 📔✨
