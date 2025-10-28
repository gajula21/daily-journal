# Frontend - Daily Journal

React-based frontend for the Daily Journal application with AI sentiment analysis.

## Features

- Modern, responsive UI with Tailwind CSS
- Dark/Light theme toggle
- Interactive charts for mood visualization
- Journal entry management (CRUD)
- Real-time mood insights
- Protected routes with authentication
- Beautiful dashboard with statistics

## Setup

### Installation

```bash
npm install
```

### Configuration

If your backend is running on a different URL, create a `.env` file:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Development

```bash
npm start
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Project Structure

```
src/
├── components/        # React components
│   ├── auth/         # Login and Signup
│   ├── Dashboard.js  # Main dashboard with charts
│   ├── EntryList.js  # Entry list and filtering
│   ├── JournalEntryModal.js  # Create/Edit entry modal
│   ├── AllEntries.js # All entries page
│   ├── Layout.js     # Navigation and layout
│   └── ProtectedRoute.js  # Auth protection
├── context/
│   └── AuthContext.js  # Global auth state
├── utils/
│   └── api.js        # API utility functions
├── App.js            # Main app component
├── index.js          # Entry point
└── index.css         # Global styles
```

## Technologies

- React 19
- React Router DOM 6
- Chart.js & react-chartjs-2
- Tailwind CSS (CDN)
- Context API for state management

## Environment Variables

- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Features in Detail

### Authentication

- Sign up / Login with JWT tokens
- Session persistence
- Protected routes

### Dashboard

- Statistics cards
- 30-day mood trend line chart
- Mood distribution donut chart
- Recent entries list

### Journal Management

- Create new entries
- Edit existing entries (re-analyzes sentiment)
- Delete entries
- Filter by mood
- View sentiment scores
- See AI-generated emotional summaries

### UI/UX

- Responsive design
- Dark/Light theme
- Modern card-based layout
- Smooth transitions
- Loading states
- Error handling

## Troubleshooting

### Can't connect to backend

- Check that backend is running on port 5000
- Verify API_URL in .env file
- Check browser console for CORS errors

### Charts not displaying

- Make sure Chart.js dependencies are installed
- Check browser console for errors

### Theme not persisting

- Clear localStorage if theme gets stuck
- Check that browser supports localStorage

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
