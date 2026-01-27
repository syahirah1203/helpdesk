# Helpdesk POLIMAS Mobile App

A comprehensive React Native mobile application for POLIMAS Helpdesk system with authentication, complaint management, and multi-department support. Built with Expo, React Native Paper, and TypeScript.

![POLIMAS Logo](assets/polimas.png.png)

## 📱 Overview

The Helpdesk POLIMAS app streamlines the complaint submission and tracking process for both students and staff at Politeknik Sultan Mizan Zainal Abidin (POLIMAS). The system supports multiple departments including USTM (ICT) and UPS (Facilities Management).

## ✨ Key Features

### 🔐 Authentication System
- User registration with email verification
- Secure login system
- Profile management with editable information
- Session persistence with AsyncStorage

### 📝 Complaint Management
- **USTM Helpdesk** - 18+ ICT-related complaint categories
  - Network Access (Capaian Rangkaian)
  - CIDOS Issues
  - WiFi Registration
  - Email Services (MyGovUC)
  - Google Workspace
  - Software Installation
  - Equipment Loss/Damage
  - Website Issues
  - And more...

- **UPS Helpdesk** - Facilities & maintenance complaints
  - Cleanliness (Kebersihan)
  - Electrical Issues (Elektrikal)
  - Infrastructure Damage
  - Vehicle Maintenance
  - Mechanical Issues
  - Furniture Damage

### 📊 Tracking & History
- View all submitted complaints in one place
- Real-time status updates (Diterima, Dalam Proses, Selesai)
- Department-specific complaint filtering
- Unique ticket number generation
- Detailed complaint information display

### 📋 Additional Features
- Survey system (Soal Selidik) for USTM, UIDM, and Library
- NADOPOD forms
- User manual access
- Contact information
- Complaint history with search functionality

## 🖼️ Screenshots

| Login | Home | Complaint Form | History |
|-------|------|----------------|---------|
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Form](docs/screenshots/form.png) | ![History](docs/screenshots/history.png) |

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or later
- **npm** or **yarn**
- **Expo CLI** (installed globally or via npx)
- **iOS Simulator** (Mac only) or **Android Studio** (for Android emulator)
- **Expo Go** app (for testing on physical devices)

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/your-org/helpdesk-polimas.git
cd helpdesk-polimas
```

2. **Install dependencies:**
```bash
npm install
```

3. **Install required packages:**
```bash
npx expo install expo-linear-gradient @react-native-async-storage/async-storage
```

4. **Start the development server:**
```bash
npx expo start
```

5. **Run on your device:**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your physical device

## 📂 Project Structure
```
helpdesk-polimas/
├── app/                          # Screen components (Expo Router)
│   ├── index.tsx                # Auth check & routing
│   ├── login.tsx                # Login screen
│   ├── register.tsx             # Registration screen
│   ├── home.tsx                 # Home screen with menu grid
│   ├── profile.tsx              # User profile management
│   ├── ustm-helpdesk.tsx        # USTM Helpdesk menu
│   ├── ups-helpdesk.tsx         # UPS Helpdesk menu
│   ├── semak-aduan.tsx          # USTM complaint status checker
│   ├── semak-aduan-ups.tsx      # UPS complaint status checker
│   ├── soal-selidik.tsx         # Survey system
│   ├── forms/                   # Complaint form screens
│   │   ├── capaian-rangkaian.tsx
│   │   ├── cidos.tsx
│   │   ├── ups-elektrikal.tsx
│   │   └── ... (18+ form components)
│   └── _layout.tsx              # Root layout with AuthProvider
├── context/                     # React Context providers
│   └── AuthContext.tsx          # Authentication context
├── config/                      # Configuration files
│   └── api.ts                   # API endpoints & methods
├── components/                  # Reusable components (if any)
├── constants/                   # App constants and theme
├── assets/                      # Images and static assets
└── docs/                        # Documentation and screenshots
```

## 🔧 Configuration

### API Setup

The app uses MockAPI for backend simulation. Update the API endpoints in `config/api.ts`:
```typescript
const API_BASE_URL = 'https://YOUR_MOCKAPI_ID.mockapi.io';

export const api = {
  // USTM Complaints
  submitComplaint: async (data: any) => {
    const response = await fetch(`${API_BASE_URL}/complaints-ustm`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, department: 'USTM' }),
    });
    return response.json();
  },
  
  // UPS Complaints
  submitUPSComplaint: async (data: any) => {
    const response = await fetch(`${API_BASE_URL}/complaints`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, department: 'UPS' }),
    });
    return response.json();
  },
  // ... other methods
};
```

### MockAPI Resources

Create these resources in MockAPI:
1. **complaints-ustm** - For USTM department complaints
2. **complaints** - For UPS department complaints

Schema for both:
```json
{
  "ticketNumber": "string",
  "email": "string",
  "name": "string",
  "phone": "string",
  "department": "string",
  "category": "string",
  "subcategory": "string",
  "unit": "string",
  "location": "string",
  "description": "string",
  "status": "string",
  "dateSubmitted": "string",
  "lastUpdate": "string",
  "kategoriPengguna": "string"
}
```

### Theme Customization

Update the primary color in your form components:
```typescript
const PRIMARY = '#D36B34'; // Orange theme for POLIMAS branding
```

## 👥 User Flow

### 1. Authentication Flow
```
Open App → Check Auth → Login/Register → Home
```

### 2. Submit Complaint Flow (USTM)
```
Home → USTM Helpdesk → Select Category → Fill Form → Submit → View in History
```

### 3. Submit Complaint Flow (UPS)
```
Home → UPS Helpdesk → Fill User Info → Select Category → Fill Form → Submit → View in History
```

### 4. Check Status Flow
```
Home → History (Clock Icon) → View All Complaints
OR
USTM Helpdesk → Semak Aduan → Enter Email → View USTM Complaints
OR
UPS Helpdesk → Semak Aduan → Enter Email → View UPS Complaints
```

## 🎨 Design System

### Colors
- **Primary Orange**: `#D36B34`
- **Primary Blue** (UPS): `#2563EB`
- **Text**: `#1F2937`
- **Muted**: `#6B7280`
- **Background**: `#F8F9FA`

### Status Colors
- **Diterima** (Received): `#22C55E` (Green)
- **Dalam Proses** (In Progress): `#F59E0B` (Orange)
- **Selesai** (Completed): `#3B82F6` (Blue)

## 📱 Key Screens Explained

### Authentication
- **Login**: Email/password authentication
- **Register**: New user registration with name, email, phone, password
- **Profile**: View and edit user information, logout option

### Helpdesk Systems
- **USTM Helpdesk**: ICT-related issues (18+ categories)
- **UPS Helpdesk**: Facilities maintenance (7 categories)

### Forms
Each category has a dedicated form with:
- Auto-filled user information from auth
- Category-specific fields
- Dropdown selectors for units and categories
- Text areas for descriptions
- File attachment option (UI only)
- Validation before submission

### History & Tracking
- Combined view of all complaints (USTM + UPS)
- Department badges to distinguish complaint types
- Status indicators with icons
- Tap to view full complaint details

## 🔐 Authentication System

The app uses AsyncStorage for local authentication:
```typescript
// Storage structure
{
  "users": [
    {
      "name": "Ahmad Ali",
      "email": "ahmad@polimas.edu.my",
      "phone": "0123456789",
      "password": "hashed_password"
    }
  ],
  "user": {
    "name": "Ahmad Ali",
    "email": "ahmad@polimas.edu.my",
    "phone": "0123456789"
  }
}
```

## 🧪 Testing

### Manual Testing Checklist

- [ ] User can register with valid email
- [ ] User cannot register with duplicate email
- [ ] User can login with correct credentials
- [ ] User stays logged in after app restart
- [ ] User can submit USTM complaints
- [ ] User can submit UPS complaints
- [ ] Complaints appear in history
- [ ] User can search complaints by email
- [ ] USTM and UPS complaints are separated correctly
- [ ] Profile information can be edited
- [ ] User can logout successfully

## 📦 Building for Production

### Android (APK)
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build APK
eas build -p android --profile preview
```

### iOS (IPA)
```bash
# Build for iOS
eas build -p ios --profile preview
```

### Publishing to App Stores

See the [Publishing Guide](docs/PUBLISHING.md) for detailed instructions on:
- Google Play Store submission
- Apple App Store submission
- Required assets and screenshots
- App store optimization

## 📊 Data Structure

### Complaint Object
```typescript
interface Complaint {
  id: string;
  ticketNumber: string;        // 5-digit random number
  email: string;
  name: string;
  phone: string;
  department: 'USTM' | 'UPS';   // Department identifier
  category: string;             // Main category
  subcategory?: string;         // Specific issue type
  unit: string;                 // User's department/unit
  location: string;             // Problem location
  description: string;          // Detailed description
  status: 'Diterima' | 'Dalam Proses' | 'Selesai';
  kategoriPengguna: 'Kakitangan' | 'Pelajar';
  dateSubmitted: string;        // ISO date string
  lastUpdate: string;           // ISO date string
}
```

## 🛠️ Technology Stack

- **Framework**: Expo SDK 52
- **Language**: TypeScript
- **UI Library**: React Native Paper 5.x
- **Navigation**: Expo Router (File-based)
- **State Management**: React Context API
- **Storage**: AsyncStorage
- **Icons**: Expo Vector Icons (Ionicons)
- **Gradients**: expo-linear-gradient
- **HTTP Client**: Fetch API
- **Backend**: MockAPI (for development)

## 📝 Dependencies
```json
{
  "expo": "~52.0.0",
  "react-native": "0.76.5",
  "react-native-paper": "^5.12.5",
  "expo-router": "~4.0.0",
  "expo-linear-gradient": "~15.0.8",
  "@react-native-async-storage/async-storage": "~2.1.0",
  "@expo/vector-icons": "^14.0.0"
}
```

## 🚧 Known Limitations

- File uploads are UI-only (not functional)
- Email notifications not implemented
- Push notifications not available
- Offline mode not supported
- Password recovery not implemented
- Real-time updates not available

## 🔮 Future Enhancements

### Priority 1 (Production Ready)
- [ ] Real backend API integration
- [ ] Admin panel for complaint management
- [ ] Email notifications
- [ ] File upload functionality
- [ ] Password reset feature

### Priority 2 (Enhanced Features)
- [ ] Push notifications
- [ ] In-app messaging
- [ ] Complaint reassignment
- [ ] Advanced search filters
- [ ] Analytics dashboard
- [ ] Multi-language support (BM/EN)

### Priority 3 (Nice to Have)
- [ ] Dark mode
- [ ] Biometric authentication
- [ ] QR code ticket scanning
- [ ] Offline mode with sync
- [ ] Chat support
- [ ] Knowledge base

## 📄 License

This project is an internship project for Politeknik Sultan Mizan Zainal Abidin (POLIMAS). All rights reserved.

## 👨‍💻 Development Team

- **Intern Developer**: [Your Name]
- **Supervisor**: [Supervisor Name]
- **Organization**: POLIMAS USTM Department

## 📞 Support & Contact

For questions, issues, or contributions:
- **Email**: helpdesk@polimas.edu.my
- **USTM Department**: [Contact Number]
- **GitHub Issues**: [Repository URL]/issues

## 🙏 Acknowledgments

- POLIMAS USTM Department for project guidance
- React Native and Expo communities
- MockAPI for backend simulation services

---

**Built with ❤️ for POLIMAS**

*Last Updated: January 2026*