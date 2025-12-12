# Smart Travel Mobile App 📱

React Native mobile application cho Smart Travel platform, được xây dựng với Expo và Expo Router.

## ✨ Features

**Modern UI/UX**

- Hero section với gradient đẹp mắt
- Featured places với images và ratings
- Bottom tab navigation
- Smooth animations và transitions

**🗺️ Places Discovery**

- Search và filter places
- Category filters (Beach, Mountain, City, etc.)
- Rating filters
- Detailed place information

**✈️ Trip Management**

- View all trips
- Trip status indicators
- Budget tracking
- Destinations count

**👤 User Profile**

- Profile information
- Travel preferences
- Settings và notifications
- Social login integration

**🔐 Authentication**

- Login với email/password
- Register với validation
- Password strength indicator
- Social authentication (Google, Facebook)

## Tech Stack

- **React Native**: 0.73.0
- **Expo**: ~50.0.0
- **Expo Router**: ~3.4.0 (File-based routing)
- **TypeScript**: 5.1.3
- **Zustand**: State management
- **API Client**: Custom API client package

## Getting Started

### Prerequisites

- Node.js 18+ và npm
- Expo CLI: `npm install -g expo-cli`
- Expo Go app trên điện thoại (iOS hoặc Android)

### Installation

1. **Install dependencies:**

```bash
cd apps/mobile
npm install
```

2. **Configure API endpoint:**

Các file đã được cấu hình sẵn API client. Nếu backend chạy ở địa chỉ khác, cập nhật trong các file:

- `app/index.tsx`
- `app/places.tsx`
- `app/trips.tsx`
- `app/login.tsx`
- `app/register.tsx`

**⚠️ Lưu ý quan trọng**: Không dùng `localhost` cho mobile app. Dùng địa chỉ IP của máy tính:

- Windows: `ipconfig` → IPv4 Address
- Mac/Linux: `ifconfig` → inet

Ví dụ:

```typescript
const apiClient = new ApiClient('http://192.168.1.100:5000/api/v1');
```

### Running the App

1. **Start Expo development server:**

```bash
npm start
```

2. **Scan QR code:**

- **iOS**: Mở Camera app và scan QR code
- **Android**: Mở Expo Go app và scan QR code

3. **Alternative methods:**

```bash
# Run on iOS simulator (cần Xcode)
npm run ios

# Run on Android emulator (cần Android Studio)
npm run android

# Run on web browser
npm run web
```

## Project Structure

```
apps/mobile/
├── app/                    # Expo Router screens
│   ├── _layout.tsx        # Root layout với tab navigation
│   ├── index.tsx          # Home screen
│   ├── places.tsx         # Places listing
│   ├── trips.tsx          # Trips management
│   ├── profile.tsx        # User profile
│   ├── login.tsx          # Login screen
│   └── register.tsx       # Registration screen
├── app.json               # Expo configuration
├── babel.config.js        # Babel config
├── package.json           # Dependencies
└── tsconfig.json          # TypeScript config
```

## Screens Overview

### 🏠 Home Screen

- Hero section với "AI-Powered Travel Planning" badge
- 3 feature cards (AI Recommendations, Smart Planning, Real Reviews)
- Featured destinations grid với images, ratings, và prices
- Navigation buttons to Places và Trips

### 🗺️ Places Screen

- Search bar để tìm kiếm destinations
- Horizontal scrollable category filters
- Rating filters (Any, 3+, 4+, 4.5+)
- Place cards với:
  - Full-width images
  - Name và location
  - Description
  - Rating và review count
  - Price

### ✈️ Trips Screen

- Empty state với "Create Trip" button
- Trip cards displaying:
  - Trip name và status badge (active/completed/cancelled)
  - Date range
  - Number of destinations
  - Budget
  - View Details button

### 👤 Profile Screen

- Header với avatar và user info
- Profile information section (email, phone)
- Travel preferences (favorite categories, budget)
- Settings menu (Notifications, Privacy, Help, About)
- Logout button

### 🔐 Auth Screens

**Login:**

- Email và password inputs
- Show/hide password toggle
- Forgot password link
- Social login buttons (Google, Facebook)
- Link to register page

**Register:**

- Full name, email, phone, password inputs
- Real-time password strength indicator
- Confirm password với match validation
- Social registration options
- Link to login page

## API Integration

Mobile app sử dụng `@smart-travel/api-client` package:

```typescript
import { ApiClient } from '@smart-travel/api-client';

const apiClient = new ApiClient('http://YOUR_IP:5000/api/v1');

// Get places với filters
const places = await apiClient.getPlaces({
  limit: 10,
  category: 'Beach',
  rating_min: 4,
});

// Authentication
const loginResponse = await apiClient.login(email, password);
const registerResponse = await apiClient.register({
  name,
  email,
  password,
  phone,
});

// Get trips
const trips = await apiClient.getTrips();
```

## Styling Guide

App sử dụng consistent design system:

**Colors:**

```typescript
Primary: '#0ea5e9'      // Sky blue
Background: '#f9fafb'   // Light gray
Card BG: '#fff'         // White
Text Dark: '#111827'    // Almost black
Text Medium: '#6b7280'  // Medium gray
Text Light: '#9ca3af'   // Light gray
Border: '#e5e7eb'       // Very light gray
Success: '#10b981'      // Green
Warning: '#f59e0b'      // Orange
Error: '#ef4444'        // Red
```

**Typography:**

```typescript
Headers: { fontSize: 24-32, fontWeight: 'bold' }
Subheaders: { fontSize: 18-20, fontWeight: 'bold' }
Body: { fontSize: 14-16, fontWeight: 'normal' }
Labels: { fontSize: 12-14, fontWeight: '600' }
```

**Spacing:**

```typescript
padding: 16 - 20; // Standard padding
margin: 8 - 16; // Standard margins
borderRadius: 12; // Card và button radius
gap: 8 - 16; // Flexbox gap
```

## Development Tips

### Hot Reload

- Shake device hoặc press `r` trong terminal
- Automatic reload khi save files

### Debug Menu

- Shake device để mở developer menu
- Enable "Debug Remote JS" để dùng Chrome DevTools

### Performance Tips

- Sử dụng `React.memo()` cho components không thay đổi thường xuyên
- Optimize images với `resizeMode="cover"`
- Lazy load data với pagination

### Common Patterns

**Loading State:**

```typescript
const [loading, setLoading] = useState(true);
// ... fetch data
{loading ? <ActivityIndicator /> : <Content />}
```

**Empty State:**

```typescript
{items.length === 0 ? (
  <View style={styles.emptyState}>
    <Text>No items found</Text>
  </View>
) : (
  <List items={items} />
)}
```

## Troubleshooting

### Cannot connect to API

**Nguyên nhân**: Mobile device không thể connect đến localhost

**Giải pháp:**

1. Đảm bảo mobile device và computer cùng WiFi
2. Dùng IP address thay vì localhost
3. Check firewall settings
4. Verify API server đang chạy

### Metro bundler error

**Giải pháp:**

```bash
# Clear cache
expo start -c

# hoặc
npx expo start --clear

# Xóa .expo directory
rm -rf .expo
```

### Dependencies issues

**Giải pháp:**

```bash
# Xóa và reinstall
rm -rf node_modules package-lock.json
npm install

# Clear npm cache
npm cache clean --force
```

### "Invariant Violation" errors

**Nguyên nhân**: Missing dependencies hoặc version conflicts

**Giải pháp:**

```bash
# Check package versions
npm list

# Update Expo SDK
npx expo install --fix
```

## Building for Production

### Setup EAS Build

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build Android APK

```bash
eas build --platform android --profile preview
```

### Build iOS IPA

```bash
eas build --platform ios --profile preview
```

### Submit to Stores

```bash
# Android
eas submit --platform android

# iOS
eas submit --platform ios
```

## Testing

### Manual Testing Checklist

- [ ] Navigation giữa các tabs hoạt động
- [ ] Search và filters work correctly
- [ ] Images load properly
- [ ] Forms validation hoạt động
- [ ] API calls handle errors gracefully
- [ ] Loading states hiển thị đúng
- [ ] Empty states display correctly

### Devices to Test

- iOS: iPhone SE, iPhone 12/13/14
- Android: Pixel, Samsung Galaxy

## Performance Optimization

1. **Images**: Optimize và resize trước khi upload
2. **Lists**: Sử dụng FlatList thay vì ScrollView cho long lists
3. **Navigation**: Lazy load screens với React.lazy
4. **API**: Implement caching strategy
5. **Animations**: Sử dụng native driver khi có thể

## Contributing

Khi thêm features:

1. Follow existing code structure
2. Maintain design consistency
3. Add proper error handling
4. Test trên cả iOS và Android
5. Update documentation

## Support

- **Expo Docs**: https://docs.expo.dev
- **React Native Docs**: https://reactnative.dev
- **Expo Router**: https://docs.expo.dev/router/introduction

## License

MIT License - Smart Travel Platform
