# Football Leagues Mobile App ⚽

A modern React Native mobile application built with Expo for browsing popular football leagues, viewing detailed standings, team information, and managing favorite leagues.

## Features

✨ **Core Features:**
- 🏆 Browse all popular football leagues
- 📊 View detailed league standings with rankings and points
- 👥 Explore teams within each league
- ❤️ Save/manage favorite leagues (persistent storage)
- 🌙 Dark mode support for comfortable viewing
- 🔐 Secure user authentication with persistent sessions
- 📱 Responsive design for all screen sizes

## Tech Stack

- **Framework:** React Native with Expo
- **Navigation:** Expo Router (file-based routing)
- **State Management:** Redux Toolkit with redux-persist
- **API:** TheSportsDB (free sports data API)
- **Form Validation:** Formik + Yup
- **Persistence:** AsyncStorage
- **UI Icons:** Feather Icons
- **HTTP Client:** Axios

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/mobile-application.git
   cd mobile-application
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npx expo start
   ```

4. **Run on your device:**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on your phone

## Test Credentials

- **Username:** `chanuka`
- **Password:** `chanuka@#`

## Project Structure

```
app/
├── (auth)/
│   ├── _layout.tsx          # Auth stack layout
│   ├── login.tsx            # Login screen
│   └── register.tsx         # Register screen (mock)
├── (tabs)/
│   ├── _layout.tsx          # Tabs layout with dark mode toggle
│   ├── home.tsx             # Leagues list
│   ├── favourites.tsx       # Saved favorites
│   ├── profile.tsx          # User profile & logout
│   └── details/
│       └── [id].tsx         # League details (standings, teams)

src/
├── api/
│   ├── apiClient.ts         # Axios instance
│   └── leaguesService.ts    # TheSportsDB API calls
├── components/
│   └── LeagueCard.tsx       # Reusable league card component
├── features/
│   ├── authSlice.ts         # Redux auth state
│   ├── leaguesSlice.ts      # Redux leagues state
│   ├── favouritesSlice.ts   # Redux favorites state
│   └── themeSlice.ts        # Redux dark mode state
├── store/
│   └── index.ts             # Redux store configuration
└── utils/
    └── theme.ts             # Light/Dark theme colors
```

## Key Features Explained

### 🔐 Authentication
- Local hardcoded authentication (no external API dependency)
- User session persists across app restarts
- Redux-based auth state management

### 🏆 League Browsing
- Fetch leagues from TheSportsDB
- Display league cards with name, country, and favorite toggle
- Real-time favorite management

### 📊 Standings Display
- Professional table layout (Rank, Team, Points)
- Team badges display
- Dark mode compatible styling

### ❤️ Favorites
- One-tap favorite toggle on league cards
- Persistent storage using AsyncStorage
- Quick access from Favorites tab

### 🌙 Dark Mode
- Toggle button in app header
- System-wide theme persistence
- All screens and components themed
- Light/Dark color palettes for perfect contrast

## API Reference

Uses **TheSportsDB** (free tier):
- Leagues: `/api/v1/json/123/all_leagues.php`
- Details: `/api/v1/json/123/lookupleague.php?id={id}`
- Teams: `/api/v1/json/123/lookup_all_teams.php?id={id}`
- Standings: `/api/v1/json/123/lookuptable.php?l={id}`

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please open an issue on GitHub.

---

**Built with ❤️ using React Native & Expo**
