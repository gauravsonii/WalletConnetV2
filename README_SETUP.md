# WalletConnect V2 DApp - Setup Guide

## ⚠️ Important: Ye Android Project Hai, NPM se nahi chalega!

Ye Kotlin/Android project hai, Node.js project nahi hai.

## Prerequisites (Pehle ye install karo)

### 1. Java JDK 17
- Download: https://adoptium.net/temurin/releases/?version=17
- Windows x64 installer (.msi) download karo
- Install karo with default settings
- JAVA_HOME environment variable set karo:
  - Win + R → sysdm.cpl → Advanced → Environment Variables
  - New System Variable: JAVA_HOME = C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot
  - PATH mein add karo: %JAVA_HOME%\bin

### 2. Android Studio (Recommended)
- Download: https://developer.android.com/studio
- Install karo with default settings

## Build Commands (Ye commands use karo)

```cmd
# Project clean karo
.\gradlew clean

# Project build karo
.\gradlew build

# Debug APK generate karo
.\gradlew assembleDebug

# Release APK generate karo
.\gradlew assembleRelease

# Device/Emulator mein install karo
.\gradlew installDebug
```

## Project Structure

- `app/` - Main Android app
- `WC2Lib/common/` - Common library
- `WC2Lib/dapp/` - WalletConnect DApp library
- `demo-apk/` - Pre-built APK

## Features

- WalletConnect V2 integration
- Modern Material Design 3 UI
- Jetpack Compose
- Session management
- QR code scanning

## Troubleshooting

1. **Java not found error**: JAVA_HOME set karo
2. **Build failed**: Android SDK install karo
3. **Device not found**: USB debugging enable karo

## APK Location

Build ke baad APK yahan milega:
- Debug: `app\build\outputs\apk\debug\app-debug.apk`
- Release: `app\build\outputs\apk\release\app-release.apk`

