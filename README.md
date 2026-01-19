# Helpdesk POLIMAS Mobile App

A React Native mobile application for POLIMAS Helpdesk system, built with Expo and React Native Paper.

## Features

- 🎨 Modern UI with orange theme matching POLIMAS branding
- 📱 Native mobile experience for iOS and Android
- 📝 Complaint submission form (Aduan Baru)
- 🔍 Check complaint status (Semak Aduan)
- 🏠 Home screen with quick access to helpdesk options
- 🎯 USTM Helpdesk integration

## Screens

1. **Splash/Welcome Screen** (`app/index.tsx`)
   - POLIMAS logo and welcome message
   - Navigation to main page

2. **Home Screen** (`app/home.tsx`)
   - Grid layout with helpdesk options
   - Search functionality
   - Bottom navigation

3. **USTM Helpdesk Screen** (`app/ustm-helpdesk.tsx`)
   - Options to create new complaint or check existing complaint

4. **New Complaint Form** (`app/aduan-baru.tsx`)
   - Name, email, phone number fields
   - Complaint type selection
   - Form validation

5. **Check Complaint Status** (`app/semak-aduan.tsx`)
   - Email and complaint number lookup
   - Status display

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo CLI (installed globally or via npx)

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npx expo start
```

3. Run on your device:

   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device

## Project Structure

```
helpdesk-paper/
├── app/                  # Screen components (Expo Router file-based routing)
│   ├── index.tsx        # Splash/Welcome screen
│   ├── home.tsx         # Home screen with menu grid
│   ├── ustm-helpdesk.tsx # USTM Helpdesk options
│   ├── aduan-baru.tsx   # New complaint form
│   └── semak-aduan.tsx  # Check complaint status
├── config/              # Configuration files
│   └── api.ts          # API endpoint configuration
├── components/          # Reusable components
├── constants/           # App constants and theme
└── assets/             # Images and static assets
```

## API Configuration

Update the API endpoints in `config/api.ts` to match your backend:

```typescript
export const API_CONFIG = {
  BASE_URL: 'https://helpdesk.polimas.edu.my',
  ENDPOINTS: {
    COMPLAINTS: '/api/complaints',
    COMPLAINT_STATUS: '/api/complaints',
  },
};
```

## Customization

### Theme Colors

The app uses an orange color scheme (`#FF6B35`) matching POLIMAS branding. You can update colors in:

- `constants/theme.ts` - General theme colors
- `app/_layout.tsx` - React Native Paper theme

### Adding New Screens

1. Create a new file in the `app/` directory
2. Use Expo Router for navigation: `router.push('/your-route')`
3. Follow the existing screen structure and styling patterns

## Dependencies

- **expo** - Expo framework
- **expo-router** - File-based routing
- **react-native-paper** - Material Design components
- **axios** - HTTP client for API calls
- **@expo/vector-icons** - Icon library

## Building for Production

### Android

```bash
npx expo build:android
```

### iOS

```bash
npx expo build:ios
```

Or use EAS Build:

```bash
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

## Notes

- The app is designed for portrait orientation
- API endpoints are currently placeholder - update them to match your backend
- Form validation is implemented but may need adjustment based on API requirements
- Some menu items (Manual Pengguna, UPS Helpdesk, etc.) need routing implementation

## License

This is an internship project for POLIMAS.

## Contact

For questions or issues, please contact the development team.
