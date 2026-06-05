# ZenTrack

<p align="center">
  <img src="assets/ZenTrack-Banner.png" alt="ZenTrack Banner" />
</p>

<p align="center">
  <strong>AI-Powered Digital Health & Telemedicine Platform</strong>
</p>

<p align="center">
  Built with React Native, Firebase, WebRTC, and modern healthcare technologies to deliver seamless patient engagement, virtual consultations, intelligent symptom analysis, and offline-first communication.
</p>

---

## Overview

ZenTrack is a comprehensive healthcare and ZenTrack platform designed to bridge the gap between patients and healthcare providers through modern mobile experiences.

The platform combines AI-assisted symptom analysis, doctor discovery, appointment scheduling, secure messaging, and real-time video consultations into a single, scalable application.

Whether users need health guidance, specialist consultations, or continuous communication with healthcare professionals, ZenTrack provides a seamless end-to-end healthcare journey.

---

## Key Features

### AI Health Assistant

Leverage AI-powered symptom analysis to help users better understand potential health concerns and determine the next appropriate steps.

### Doctor Discovery

Browse and connect with qualified healthcare professionals across multiple specialties.

### Smart Appointment Management

Schedule, manage, and track appointments with an intuitive booking experience.

### Virtual Consultations

Conduct secure video consultations directly within the application using WebRTC technology.

### Offline-First Messaging

Stay connected through real-time chat with local data persistence and synchronization.

### Multilingual Experience

Built-in internationalization support for a global audience.

### Modern Healthcare Experience

Designed with accessibility, performance, and user engagement at its core.

---

## Product Capabilities

| Module              | Description                                      |
| ------------------- | ------------------------------------------------ |
| AI Assessment       | Intelligent symptom analysis and recommendations |
| Doctor Directory    | Search and discover healthcare professionals     |
| Appointment Booking | Consultation scheduling and management           |
| Video Consultation  | Secure WebRTC-powered virtual visits             |
| Real-Time Chat      | Instant messaging between patients and doctors   |
| Live Transcription  | Speech-to-text support during consultations      |
| Health Dashboard    | Personalized health and activity overview        |
| Localization        | Multi-language support through i18next           |

---

## Technology Stack

### Mobile Development

* React Native (New Architecture)
* TypeScript

### UI & Design System

* Restyle
* React Native Skia
* React Native Reanimated
* FlashList
* Flash Calendar
* Calendar Strip
* Lottie Animations
* Fast Image
* Linear Gradient
* Bottom Sheet

### Backend & Cloud

* Firebase Authentication
* Firebase Firestore
* Firebase Storage

### Real-Time Communication

* WebRTC
* Socket.IO
* InCall Manager

### Data & Persistence

* WatermelonDB
* MMKV

### Localization

* i18next

### Speech Services

* Live Speech-to-Text Transcription

---

## Architecture Overview

```text
┌─────────────────────────────┐
│      Presentation Layer     │
├─────────────────────────────┤
│ Screens                     │
│ Components                  │
│ Navigation                  │
│ Design System               │
└──────────────┬──────────────┘
               │
┌──────────────▼──────────────┐
│       Business Layer        │
├─────────────────────────────┤
│ Feature Logic               │
│ Custom Hooks                │
│ Validation                  │
│ Application Services        │
└──────────────┬──────────────┘
               │
┌──────────────▼──────────────┐
│         Data Layer          │
├─────────────────────────────┤
│ Firebase                    │
│ WatermelonDB                │
│ MMKV                        │
│ Socket.IO                   │
│ WebRTC                      │
└─────────────────────────────┘
```

---

## Telemedicine Workflow

```text
Patient
   │
   ▼
Book Appointment
   │
   ▼
Doctor Confirmation
   │
   ▼
Consultation Room Creation
   │
   ▼
Socket Signaling
   │
   ▼
WebRTC Connection
   │
   ▼
Video Consultation
   │
   ▼
Follow-up Messaging
```

---

## Project Structure

```text
app/
├── assets/
├── components/
├── data/
├── db/
├── hooks/
├── i18n/
├── layouts/
├── navigators/
├── screens/
├── services/
│   ├── firebase/
│   ├── sockets/
│   ├── webrtc/
│   └── api/
├── theme/
└── utils/
```


## Installation

### Prerequisites

* Node.js
* Yarn
* React Native CLI
* Android Studio
* Xcode (macOS)
* CocoaPods

### Install Dependencies

```bash
yarn install
```

### iOS Setup

```bash
cd ios
pod install
cd ..
```

### Start Metro

```bash
yarn start
```

---

## Development Commands

### Android

```bash
yarn a:d:d
```

### Android Staging

```bash
yarn a:s:d
```

### Android Production

```bash
yarn a:p:d
```

### iOS Development

```bash
yarn i:d:d
```

### iOS Staging

```bash
yarn i:s:d
```

### iOS Production

```bash
yarn i:p:d
```

---

## Future Roadmap

* Electronic Medical Records (EMR)
* Prescription Management
* Health Reports & Analytics
* Wearable Device Integration
* AI Health Monitoring
* Push Notifications
* Provider Dashboard
* Telemedicine Analytics

---

## Security

ZenTrack follows modern mobile security practices:

* Firebase Authentication
* Secure local storage using MMKV
* Protected real-time communication
* Encrypted WebRTC sessions
* Role-based access controls

---

## License

This project is proprietary and intended for internal or commercial use.

---

## About ZenTrack

ZenTrack empowers individuals to take control of their health through intelligent technology, secure communication, and seamless access to healthcare professionals—all from a single mobile platform.
