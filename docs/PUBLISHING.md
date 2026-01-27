# Publishing Guide - Helpdesk POLIMAS App

Complete guide for publishing the Helpdesk POLIMAS app to Google Play Store and Apple App Store.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Google Play Store](#google-play-store)
- [Apple App Store](#apple-app-store)
- [Cost Breakdown](#cost-breakdown)
- [Required Assets](#required-assets)
- [App Store Optimization](#app-store-optimization)
- [Maintenance](#maintenance)

---

## Prerequisites

### Developer Accounts
1. **Google Play Console Account**
   - One-time fee: $25 USD (~RM 110)
   - [Create Account](https://play.google.com/console/signup)

2. **Apple Developer Program**
   - Annual fee: $99 USD (~RM 440/year)
   - [Enroll Here](https://developer.apple.com/programs/enroll/)

### Development Tools
- Expo Account (free)
- EAS CLI installed: `npm install -g eas-cli`
- Expo project configured

---

## Google Play Store

### Step 1: Prepare Your App

1. **Update app.json/app.config.js:**
```json
{
  "expo": {
    "name": "Helpdesk POLIMAS",
    "slug": "helpdesk-polimas",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#D36B34"
    },
    "android": {
      "package": "my.edu.polimas.helpdesk",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#D36B34"
      },
      "permissions": [
        "INTERNET",
        "ACCESS_NETWORK_STATE"
      ]
    }
  }
}
```

2. **Create Privacy Policy**
   - Host at: `https://polimas.edu.my/helpdesk/privacy-policy`
   - Must include data collection, usage, and storage policies

### Step 2: Build the APK/AAB
```bash
# Login to Expo
eas login

# Configure build (first time only)
eas build:configure

# Build for Google Play (AAB format recommended)
eas build -p android --profile production

# Or build APK for testing
eas build -p android --profile preview
```

### Step 3: Create Google Play Console Listing

1. **Login to Google Play Console**
   - Go to [play.google.com/console](https://play.google.com/console)

2. **Create New App**
   - App name: "Helpdesk POLIMAS"
   - Default language: Malay (Bahasa Malaysia)
   - App or game: App
   - Free or paid: Free

3. **Complete Store Listing**

   **Short Description (80 chars max):**
```
   Sistem Helpdesk POLIMAS untuk aduan ICT dan kemudahan
```

   **Full Description (4000 chars max):**
```
   Aplikasi Helpdesk POLIMAS memudahkan pelajar dan staf untuk:

   ✅ Hantar aduan ICT (USTM)
   ✅ Hantar aduan kemudahan (UPS)
   ✅ Jejak status aduan
   ✅ Lihat sejarah aduan
   ✅ Isi soal selidik

   CIRI-CIRI UTAMA:
   
   USTM Helpdesk (18+ Kategori)
   • Capaian Rangkaian & WiFi
   • CIDOS
   • E-mel MyGovUC
   • Google Workspace
   • Instalasi Perisian
   • Kehilangan/Kerosakan Peralatan
   • Laman Web POLIMAS
   • Dan banyak lagi...

   UPS Helpdesk (7 Kategori)
   • Kebersihan
   • Kerosakan Elektrikal
   • Infrastruktur
   • Kenderaan
   • Mekanikal
   • Perabot
   • Lain-lain

   Ciri Tambahan:
   • Pengesanan status real-time
   • Sejarah aduan lengkap
   • Sistem soal selidik
   • Borang NADOPOD
   • Manual pengguna

   Aplikasi ini adalah untuk kegunaan komuniti POLIMAS sahaja.
```

   **App Category:**
   - Category: Productivity
   - Tags: helpdesk, support, ticketing

   **Contact Details:**
   - Email: helpdesk@polimas.edu.my
   - Phone: +60 9-612 5400
   - Website: https://www.polimas.edu.my

4. **Upload Assets** (see [Required Assets](#required-assets))

5. **Content Rating**
   - Complete questionnaire
   - Select: Education, Utility
   - Answer "No" to violent/mature content questions

6. **Pricing & Distribution**
   - Free app
   - Countries: Malaysia (or worldwide)
   - Content guidelines: Accept all

7. **Upload AAB/APK**
   - Go to Production → Create new release
   - Upload the AAB file from EAS build
   - Add release notes in Malay and English

8. **Submit for Review**
   - Review takes 1-7 days
   - You'll receive email when approved

---

## Apple App Store

### Step 1: Enroll in Apple Developer Program

1. Visit [developer.apple.com](https://developer.apple.com/programs/)
2. Enroll with your organization or as individual
3. Pay $99 USD annual fee
4. Wait for approval (1-2 days)

### Step 2: Prepare Your App

1. **Update app.json for iOS:**
```json
{
  "expo": {
    "ios": {
      "bundleIdentifier": "my.edu.polimas.helpdesk",
      "buildNumber": "1.0.0",
      "supportsTablet": false,
      "infoPlist": {
        "NSPhotoLibraryUsageDescription": "Allow Helpdesk to access your photos to attach images to complaints."
      }
    }
  }
}
```

2. **Create App in App Store Connect**
   - Go to [appstoreconnect.apple.com](https://appstoreconnect.apple.com)
   - My Apps → + → New App
   - Platform: iOS
   - Name: Helpdesk POLIMAS
   - Primary Language: Malay
   - Bundle ID: my.edu.polimas.helpdesk
   - SKU: helpdesk-polimas-001

### Step 3: Build for iOS
```bash
# Build for iOS
eas build -p ios --profile production

# This will generate an IPA file
```

### Step 4: Complete App Store Listing

1. **App Information**
   - Name: Helpdesk POLIMAS
   - Subtitle: Sistem Aduan ICT & Kemudahan
   - Privacy Policy URL: https://polimas.edu.my/helpdesk/privacy-policy

2. **Pricing and Availability**
   - Price: Free
   - Availability: Malaysia (or worldwide)

3. **App Store Description** (Same as Google Play, max 4000 chars)

4. **Keywords** (max 100 chars):
```
   helpdesk,aduan,polimas,ustm,ups,ict,support,tiket,complaint,ticket
```

5. **Upload Screenshots** (see [Required Assets](#required-assets))

6. **App Review Information**
   - Contact: helpdesk@polimas.edu.my
   - Phone: +60 9-612 5400
   - Demo account (if needed):
     - Email: demo@polimas.edu.my
     - Password: DemoPass123

7. **Version Information**
   - Version: 1.0.0
   - Copyright: © 2026 POLIMAS
   - Release: Automatically after approval

8. **Upload Build**
   - After EAS build completes, it auto-uploads to TestFlight
   - Select the build in App Store Connect
   - Submit for review

9. **Submit for Review**
   - Review takes 1-3 days (stricter than Google)
   - Be prepared to answer questions

---

## Cost Breakdown

### Initial Setup Costs

| Item | USD | MYR | Frequency |
|------|-----|-----|-----------|
| Google Play Developer | $25 | RM 110 | One-time |
| Apple Developer Program | $99 | RM 440 | Annual |
| **Total Year 1** | **$124** | **RM 550** | - |

### Yearly Costs (After Year 1)

| Item | USD | MYR |
|------|-----|-----|
| Apple Developer Renewal | $99 | RM 440 |
| Google Play | $0 | RM 0 |
| **Total Yearly** | **$99** | **RM 440** |

### Optional Costs

| Service | Monthly | Annual |
|---------|---------|--------|
| Expo EAS Build (Free tier) | $0 | $0 |
| Expo EAS Build (Production) | $29 | $348 |
| Backend Hosting (Cloud) | $25-80 | $300-960 |
| Domain & SSL | - | $10-65 |
| Email Service (SendGrid) | $0-50 | $0-600 |

### Recommended Budget

**Minimum (Android Only):**
- Year 1: $25 (RM 110)
- Ongoing: $0/year

**Recommended (Both Platforms):**
- Year 1: $124 (RM 550) + Backend costs
- Ongoing: $99/year (RM 440) + Backend costs

**Full Production Setup:**
- Year 1: ~$700-1,100 (RM 3,110-4,880)
- Ongoing: ~$700-1,000/year (RM 3,110-4,440)

---

## Required Assets

### App Icons

**Google Play:**
- High-res icon: 512x512 px (PNG)
- Adaptive icon: 512x512 px foreground + background

**Apple:**
- App icon: 1024x1024 px (PNG, no transparency)

### Screenshots

**Android (Google Play):**
- Phone: 1080x1920 px (minimum 2, maximum 8)
- 7-inch tablet: 1200x1920 px (optional)
- 10-inch tablet: 1600x2560 px (optional)

Required screenshots:
1. Login screen
2. Home screen
3. USTM Helpdesk menu
4. Complaint form
5. Complaint history
6. Profile screen

**iOS (App Store):**
- 6.7" (iPhone 14 Pro Max): 1290x2796 px
- 6.5" (iPhone 11 Pro Max): 1242x2688 px
- 5.5" (iPhone 8 Plus): 1242x2208 px

Minimum 3 screenshots required.

### Feature Graphic (Google Play)

- Size: 1024x500 px
- Format: PNG or JPEG
- No transparency
- Feature graphic showing app highlights

### Promotional Assets (Optional but Recommended)

- Promo video (30 seconds, max 100MB)
- Banner graphics for Play Store features

---

## App Store Optimization (ASO)

### Keywords Strategy

**Primary Keywords:**
- helpdesk polimas
- aduan ict
- ustm polimas
- ups polimas
- sistem aduan

**Secondary Keywords:**
- complaint system
- ticket system
- polimas app
- politeknik helpdesk

### Optimized Title

**Google Play:** Helpdesk POLIMAS - Sistem Aduan ICT & Kemudahan

**App Store:** Helpdesk POLIMAS

### Description Best Practices

1. ✅ Start with benefits (what users get)
2. ✅ Use bullet points for features
3. ✅ Include relevant keywords naturally
4. ✅ Add social proof if available
5. ✅ Clear call-to-action

### Getting Reviews

1. Prompt users after successful complaint submission
2. Use in-app review API
3. Respond to all reviews professionally
4. Address negative feedback quickly

---

## Maintenance

### Regular Updates

**Monthly:**
- Monitor crash reports
- Review user feedback
- Check for OS compatibility issues

**Quarterly:**
- Update dependencies
- Security patches
- Feature enhancements

**Annually:**
- Renew Apple Developer license
- Review and update privacy policy
- Major version updates

### Version Updates

**Patch (1.0.1):**
- Bug fixes
- Minor improvements

**Minor (1.1.0):**
- New features
- UI improvements

**Major (2.0.0):**
- Significant changes
- Redesign
- Breaking changes

### Update Process

1. Test thoroughly in development
2. Submit to TestFlight/Internal testing
3. Gather feedback
4. Submit to stores
5. Monitor for issues post-launch

---

## Troubleshooting

### Common Rejection Reasons

**Google Play:**
- Incomplete privacy policy
- Misleading screenshots
- Broken app functionality
- Missing content rating

**App Store:**
- App crashes on launch
- Features don't work as described
- Missing privacy disclosures
- Poor user interface
- Requires login without demo account

### How to Respond to Rejections

1. Read the rejection reason carefully
2. Fix all mentioned issues
3. Test thoroughly
4. Add detailed notes explaining fixes
5. Resubmit

---

## Post-Launch Checklist

- [ ] Monitor crash analytics
- [ ] Set up Google Analytics/Firebase
- [ ] Create support email autoresponder
- [ ] Document common user issues
- [ ] Plan marketing strategy
- [ ] Gather user feedback
- [ ] Schedule first update
- [ ] Monitor store reviews daily (first week)
- [ ] Prepare press release (if applicable)
- [ ] Update POLIMAS website with app links

---

## Resources

### Official Documentation
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [App Store Connect Help](https://help.apple.com/app-store-connect/)
- [Expo EAS Build](https://docs.expo.dev/build/introduction/)

### Useful Tools
- [App Icon Generator](https://easyappicon.com/)
- [Screenshot Builder](https://www.appure.io/)
- [ASO Tools](https://www.apptweak.com/)

### Support Contacts
- Expo Support: https://expo.dev/support
- Google Play Support: Via Play Console
- Apple Developer Support: https://developer.apple.com/support/

---

**Last Updated:** January 2026

**Prepared by:** Syahirah - POLIMAS Intern