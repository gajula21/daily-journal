# Backend Setup Guide

## Environment Variables

Create a `.env` file in the `backend` directory with the following variables:

```env
# Server Configuration
PORT=5000

# MongoDB Connection
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/daily-journal

# Or for MongoDB Atlas (cloud):
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/daily-journal

# JWT Secret (Use a long random string in production)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Google Gemini AI API Key
# Get your API key from: https://makersuite.google.com/app/apikey
GOOGLE_GEMINI_API_KEY=your-google-gemini-api-key
```

## Installation

1. Make sure you have Node.js installed (v14 or higher)

2. Install dependencies:

```bash
npm install
```

3. Start MongoDB (if running locally):

```bash
# On macOS with Homebrew:
brew services start mongodb-community

# On Linux:
sudo systemctl start mongod

# Or run MongoDB directly:
mongod
```

4. Start the backend server:

```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

The server will start on `http://localhost:5000`

## Testing the Backend

You can test the health endpoint:

```bash
curl http://localhost:5000/health
```

Expected response:

```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## MongoDB Setup

### Local MongoDB

1. Download and install MongoDB Community Edition from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service
3. The connection string will be: `mongodb://localhost:27017/daily-journal`

### MongoDB Atlas (Cloud)

1. Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and add it to `.env`

## Getting Google Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key and add it to your `.env` file

## Troubleshooting

### MongoDB Connection Error

- Make sure MongoDB is running
- Check your MONGODB_URI in .env file
- For MongoDB Atlas: Check your IP whitelist settings

### Port Already in Use

- Change the PORT in .env file
- Or kill the process using that port

### API Key Issues

- Make sure your Google Gemini API key is correct
- Check if you have exceeded API limits

## Production Deployment

For production deployment:

1. Use environment variables from your hosting platform
2. Set `NODE_ENV=production`
3. Use a strong JWT_SECRET
4. Enable MongoDB authentication
5. Set up SSL/HTTPS
6. Configure rate limiting appropriately

