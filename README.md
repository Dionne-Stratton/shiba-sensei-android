# Shiba-Sensei Android

### A React Native Android app designed to supplement Japanese language learning by providing a simple yet engaging way to review vocabulary.

Shiba-Sensei helps learners of the Japanese language through a clean and interactive mobile app that uses direct input for review questions and implements a spaced repetition system.

---

## Quicklinks

- [Getting Started](#getting-started)
- [Tech Stack](#tech-stack)
- [Useful Resources](#useful-resources)
- [Project MVP Features](#project-mvp-features)
  - [Authorization](#authorization)
  - [Dashboard](#dashboard)
  - [Lessons](#lessons)
  - [Reviews](#reviews)
  - [Vocabulary](#vocabulary)
  - [Account Settings](#account-settings)
  - [Danger Zone](#danger-zone)
- [Features for Future Release](#features-for-future-release)
  - [Audio Clips](#audio-clips)
  - [Monthly Subscription](#monthly-subscription)

---

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Android Studio (for Android development)
- Expo CLI (optional, but recommended)

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd shiba-sensei-android
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the Expo development server:

   ```bash
   npm start
   # or
   expo start
   ```

4. Run on Android:

   ```bash
   npm run android
   # or
   expo start --android
   ```

   Make sure you have:

   - An Android emulator running, or
   - A physical Android device connected via USB with USB debugging enabled

### Development

- **Start Expo**: `npm start` or `expo start`
- **Run on Android**: `npm run android` or `expo start --android`
- **Run on iOS**: `npm run ios` or `expo start --ios` (if configured)

---

## Tech Stack

- **React Native** (0.81.5) - Mobile app framework
- **Expo** (~54.0.24) - Development platform and tooling
- **React Navigation** - Navigation library
  - `@react-navigation/native` (^7.1.20)
  - `@react-navigation/stack` (^7.6.4)
  - `@react-navigation/bottom-tabs` (^7.8.5)
- **React** (19.1.0) - UI library
- **Axios** (^1.13.2) - HTTP client
- **AsyncStorage** (@react-native-async-storage/async-storage ^2.2.0) - Local data persistence
- **Yup** (^1.7.1) - Schema validation
- **React Native Gesture Handler** (~2.28.0) - Touch gesture system
- **React Native Safe Area Context** (~5.6.2) - Safe area handling
- **React Native Screens** (~4.16.0) - Native screen management

---

## Useful Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Navigation Documentation](https://reactnavigation.org/)
- [Contribution Guidelines](https://github.com/Grow-Work/.github/blob/main/GENERAL-CONTRIBUTING.md)
- [Markdown Basics](https://docs.github.com/github/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)

---

## Project MVP Features

Minimum viable product features for the Android mobile app.

### Authorization

- **Sign Up**

  - Creates a new user with level 1, first lesson set, email, and hashed password.

- **Sign In**

  - Redirects to the dashboard and updates nav items.

- **Sign Out**

  - Redirects to the landing page and resets nav items.

- **Password Reset**
  - Sends a reset pin to the user’s email. If the correct pin, email, and new password are entered, the password is updated and the user is redirected to login.

---

### Dashboard

- Buttons with counts for available Lessons and Reviews
- Displays next available review date/time
- Mastery progress bar for the current level

---

### Lessons

- Displays Japanese (kanji and kana), pronunciation, and meaning (word or phrase)
- Viewing lessons adds them to the reviews list with rank 1 (“New”) and makes them available for review immediately
- Forward/backward navigation through lessons
- New lessons are unlocked when 80% of the current set reaches mastery rank 3+
- New lessons are added to existing lesson lists

---

### Reviews

- Randomizes available reviews
- Direct input for answers
- Built-in Japanese "keyboard" for reading input
- Language detection and enforcement
- Gives feedback (correct/incorrect) and shows correct answer
- Requires correct meaning **and** reading to rank up
- Items answered incorrectly are ranked down (unless already at minimum rank)
- Next review date calculated using spaced repetition based on new rank
- Completing all reviews or clicking Dashboard submits vocab item data

---

### Vocabulary

- Displays: Japanese (kanji and kana), meaning, pronunciation, level, and mastery rank

---

### Account Settings

- Checkbox: Show kana during reviews
- Checkbox: Show pronunciation during reviews
- Settings saved in AsyncStorage (local device storage)

---

### Danger Zone

- Reset all learning progress
- Delete account

---

## Features for Future Release

Planned additions for all platforms.

### Audio Clips

- Listen to native speakers pronounce each vocabulary item.

### Monthly Subscription

- Paid access model beyond level 3.

---

## Got ideas for more features?

📬 Reach out — I’d love to hear from you!
