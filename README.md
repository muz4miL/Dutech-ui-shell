# Dutech UI Shell — React Native

A **17-module EdTech enterprise mobile app** built with **Expo** and **NativeWind**, featuring a "2026 Neo-Glassmorphism" design system. This shell covers the 4-tab navigation structure and core UI screens. Additional modules will be added incrementally.

---

## 🏗 Architecture

```
Dutech-ui-shell/
├── App.tsx                        # RN entry — GestureHandlerRootView → SafeAreaProvider → NavigationContainer
├── global.css                     # NativeWind v4 CSS entrypoint (@tailwind base/components/utilities)
├── src/
│   ├── navigation/
│   │   ├── types.ts               # Typed param lists for every navigator
│   │   ├── HomeStack.tsx          # NativeStack: Dashboard → Assessment
│   │   └── TabNavigator.tsx       # Bottom tabs + floating pill custom tab bar
│   ├── screens/
│   │   ├── DashboardScreen.tsx    # Home tab — hero card, stats, module grid, activity feed
│   │   ├── AssessmentScreen.tsx   # Audio player, mic recording, MCQ — nested in Home stack
│   │   ├── CommunityScreen.tsx    # Frosted-glass header, study groups, discussion feed
│   │   ├── MessagesScreen.tsx     # Search + filter pills + FlatList chat rows
│   │   └── ProfileScreen.tsx      # Placeholder for Module 5
│   └── components/
│       ├── GlassCard.tsx          # expo-blur BlurView card (iOS) / opaque fallback (Android)
│       ├── StatCard.tsx           # Quick-stat tile
│       ├── ModuleCard.tsx         # Dashboard module grid button
│       ├── StudyGroupCard.tsx     # Horizontal-scroll study group card with ping animation
│       ├── PostCard.tsx           # Community discussion post card
│       └── ChatItem.tsx           # Messages chat list row
├── tailwind.config.js             # NativeWind preset + brand colours
├── babel.config.js                # babel-preset-expo + nativewind/babel
├── metro.config.js                # withNativeWind wrapper
├── app.json                       # Expo SDK 52 config
└── package.json                   # All dependencies
```

---

## 🔑 Web → React Native Translation Reference

| Web (React DOM)             | React Native                                 | Why                                             |
|-----------------------------|----------------------------------------------|-------------------------------------------------|
| `<div>`                     | `<View>`                                     | RN has no DOM; View is the fundamental box      |
| `<p>`, `<h1>`, `<span>`    | `<Text>`                                     | All text must be inside `<Text>`                |
| `<button>`                  | `<TouchableOpacity>` / `<Pressable>`         | Native touch feedback & accessibility           |
| `<img src="">`              | `<Image source={{ uri: "" }}>`               | RN Image handles network + local assets         |
| `<input type="text">`       | `<TextInput>`                                | Native keyboard management                      |
| `overflow-x: auto`          | `<ScrollView horizontal>`                    | Flex scroll container                           |
| `backdrop-blur-md`          | `<BlurView>` from **expo-blur**              | Native GPU blur; iOS only (Android fallback)    |
| `bg-gradient-to-br`         | `<LinearGradient>` from **expo-linear-gradient** | Native gradient render                     |
| CSS `@keyframes` animation  | `Animated` API / **react-native-reanimated** | JS-driven animation on the UI thread            |
| `position: fixed`           | `position: 'absolute'` + `zIndex`           | RN uses absolute positioning                    |
| `min-h-screen`              | `flex: 1`                                    | Screen filling in RN flex model                 |
| `hover:*` / `focus:*`       | `onPress` state + conditional styles        | No CSS pseudo-classes in RN                     |
| `className="…"` (Tailwind)  | `className="…"` via **NativeWind v4**        | Same tokens, compiled to StyleSheet at build    |

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli` (or use `npx expo`)
- iOS: Xcode 15+ (Mac only)
- Android: Android Studio + emulator

### Step 1 — Install dependencies
```bash
npm install
```

### Step 2 — Start the dev server
```bash
npx expo start
```
Then press:
- `i` to open iOS Simulator
- `a` to open Android Emulator
- Scan QR with **Expo Go** for a physical device

---

## 🌿 Git Setup (fresh repository)

If you are pushing this to a new GitHub repository:

```bash
# 1. Initialise git (if not already done)
git init

# 2. Stage all project files
git add .

# 3. Initial commit
git commit -m "feat: React Native shell — 4-tab Expo app with NativeWind & Neo-Glassmorphism"

# 4. Add your remote (replace the URL with your repo's URL)
git remote add origin https://github.com/<your-username>/Dutech-ui-shell.git

# 5. Push
git push -u origin main
```

---

## 🎨 Neo-Glassmorphism Implementation

### True Blur (iOS)
```tsx
import { BlurView } from 'expo-blur';

<BlurView intensity={60} tint="light" style={{ borderRadius: 16, overflow: 'hidden' }}>
  {/* card content */}
</BlurView>
```

### Gradient Cards
```tsx
import { LinearGradient } from 'expo-linear-gradient';

<LinearGradient
  colors={['#4f46e5', '#6366f1', '#3b82f6']}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 1 }}
  style={{ borderRadius: 24, padding: 24 }}
>
  {/* hero content */}
</LinearGradient>
```

### Android Fallback
`expo-blur` has limited support on Android. The `<GlassCard>` component (`src/components/GlassCard.tsx`) handles this with a `Platform.OS` check, falling back to `rgba(255,255,255,0.85)`.

---

## 📦 Key Dependencies

| Package | Purpose |
|---|---|
| `expo ~52.0.0` | Cross-platform app runtime |
| `nativewind ^4.1.23` | Tailwind CSS for React Native |
| `tailwindcss ^3.4.15` | CSS utility engine |
| `expo-blur ~14.0.1` | Native `backdrop-filter: blur()` |
| `expo-linear-gradient ~14.0.1` | Native CSS gradients |
| `@react-navigation/native` | Navigation container |
| `@react-navigation/bottom-tabs` | 4-tab navigator |
| `@react-navigation/native-stack` | Stack navigator (Dashboard → Assessment) |
| `react-native-reanimated ~3.16.1` | High-performance animations |
| `lucide-react-native ^0.469.0` | Icon library (same API as web lucide-react) |
| `react-native-svg 15.8.0` | SVG renderer (peer dep for lucide) |

---

## 🗺 Module Roadmap

| # | Module | Screen |
|---|---|---|
| 1 | Student Dashboard | ✅ `DashboardScreen` |
| 2 | Course Materials | 🔲 Extend HomeStack |
| 3 | Examinations | ✅ `AssessmentScreen` (shell) |
| 4 | Community Hub | ✅ `CommunityScreen` |
| 5 | User Profile | ✅ `ProfileScreen` (placeholder) |
| 6 | Messages | ✅ `MessagesScreen` |
| 7–17 | … | 🔲 Coming soon |
