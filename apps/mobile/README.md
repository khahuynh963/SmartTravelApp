# Smart Travel Mobile App

React Native mobile application built with Expo.

## Technology Stack

- React Native
- Expo
- TypeScript
- React Navigation
- Expo Router

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
# Start Expo
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web
```

## Project Structure

```
app/
├── _layout.tsx     # Root layout
├── index.tsx       # Home screen
├── places.tsx      # Places screen
├── trips.tsx       # Trips screen
└── profile.tsx     # Profile screen
```

## Configuration

Edit `app.json` for:
- App name and version
- Icon and splash screen
- iOS/Android specific settings
- Required permissions
- Google Maps API key

## Building for Production

### Android (APK)

```bash
eas build --platform android
```

### iOS (IPA)

```bash
eas build --platform ios
```

### Submit to Stores

```bash
# Android
eas submit --platform android

# iOS
eas submit --platform ios
```

## Environment Variables

Create `.env`:

```env
EXPO_PUBLIC_API_URL=https://api.smarttravel.com/api/v1
EXPO_PUBLIC_SOCKET_URL=https://api.smarttravel.com
EXPO_PUBLIC_GOOGLE_MAPS_KEY=your-key
```

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
