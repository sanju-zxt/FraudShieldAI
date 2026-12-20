# 🛡 FraudShield AI

**Last documentation update:** 20 December 2026

FraudShield AI is a fraud-awareness prototype that demonstrates how suspicious SMS and message content can be screened using transparent, keyword-based rules. The repository contains a React Native mobile prototype and a browser-based demonstration.

> **Project status:** Prototype / demonstration. The current implementation is not a trained AI model, certified security product, or production fraud-detection service.

## 🚀 Current prototype features

- Manual message scanning
- Rule-based risk scoring
- Threat-level classification
- Explanations of matched message patterns
- Suggested safety actions
- In-memory scan history in the mobile prototype
- Browser demo with locally stored scan history
- Sample messages for demonstration

## 🧠 How the current detection works

The prototype checks message text for configured patterns, including:

- OTP-related language
- Bank or account references
- Urgency pressure
- Prize or lottery claims
- Requests to click links

Each matched rule contributes points to a heuristic risk score. The result is a demonstration signal only: it is not a probability of fraud, and a low score does not establish that a message is safe.

## 📱 Try the browser demonstration

Open the deployed browser demo:

https://fraudshield-ai-sanju-zxts-projects.vercel.app

Paste a message or select one of the sample messages to see the rule-based analysis. The browser demo runs its analysis locally and stores its recent scan history in the browser's local storage.

## 📲 Run the React Native prototype

### Requirements

- Node.js (see the React Native 0.72 compatibility requirements)
- npm
- Android Studio and Android SDK for Android
- Xcode and CocoaPods for iOS (macOS only)

### Installation

```bash
npm install
```

### Start Metro

```bash
npm start
```

### Run on Android

In a separate terminal:

```bash
npm run android
```

### Run on iOS

On macOS, install iOS dependencies if required:

```bash
cd ios
pod install
cd ..
npm run ios
```

## 🛠 Technology

- React Native 0.72.6
- React 18
- TypeScript
- JavaScript
- HTML, CSS and browser JavaScript for the web demonstration

## ⚠️ Limitations and safety

- The current scanner uses keyword/rule matching, not a trained machine-learning model.
- The prototype does not automatically read incoming SMS messages or monitor a device in the background.
- It does not verify URLs against live threat-intelligence services.
- It does not provide a guarantee that a message is legitimate or fraudulent.
- Never share OTPs, PINs, passwords, or banking credentials through links or messages. Verify unexpected requests through an independently obtained official channel.

## 🔭 Possible future work

- Regional-language message analysis
- Evaluated machine-learning classification
- URL reputation and phishing-domain checks
- Secure backend and user authentication
- Permission-based Android SMS integration
- Model evaluation using documented datasets and metrics

These are potential extensions and should not be considered implemented features until they are built and tested.

## 👨‍💻 Project

Developed for the SkyForger Technologies Internship Program.

**Repository:** https://github.com/sanju-zxt/FraudShieldAI  
**Documentation last updated:** 20 December 2026
