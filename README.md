# Vikaspedia – Synchronized Text-to-Speech with Text Highlighting

## Project Overview
This project is a React-based frontend application that demonstrates synchronized
Text-to-Speech (TTS) with real-time text highlighting. As the text is read aloud using
browser-based TTS, the currently spoken word is highlighted on the screen.

The solution is designed to improve content comprehension for users with low literacy
or visual impairments and aligns with Vikaspedia’s goal of last-mile knowledge delivery.

---

## Features
- Frontend-only implementation (no backend)
- Text-to-Speech using browser SpeechSynthesis API
- Real-time word-level text highlighting
- Play, Pause, Resume, and Stop controls
- Language selection with graceful fallback
- Clean and responsive UI using Material UI (MUI)

---

## Technologies Used
- React (Hooks-based)
- Material UI (MUI)
- Browser SpeechSynthesis API

---

## Setup Instructions
1. Clone the repository
2. Install dependencies:
3. Start the application:
4. Open browser at: http://localhost:3000

---

## Supported Languages
- English (en-IN)
- Hindi (hi-IN)
- Marathi (mr-IN)
- Gujarati (gu-IN)
- Tamil (ta-IN)
- Telugu (te-IN)

> Note: Indian language TTS support depends on browser and OS-level voice availability.
If a selected language voice is unavailable, the application gracefully falls back to the
default voice.

---

## Browser Compatibility & Testing
Tested on:
- Google Chrome (Desktop)
- Microsoft Edge
- Mobile Chrome (Android)

Observations:
- English TTS works across all browsers.
- Indian language voices depend on browser/OS availability.
- Text highlighting remains synchronized across devices.

---

### Mobile Testing 
- On Android Chrome, Text-to-Speech works correctly.
- However, real-time word-level highlighting using the `onboundary` event is limited due to browser API constraints.
- Sentence-level audio playback remains functional, and the limitation is documented as per Web Speech API behavior on mobile browsers.

---

## Known Limitations
- Some browsers do not provide built-in voices for all Indian languages.
- Speech rate and pronunciation may vary depending on browser implementation.

---

## Conclusion
This prototype successfully demonstrates synchronized Text-to-Speech with real-time
text highlighting using modern frontend technologies, fulfilling the objectives of the
Vikaspedia internship Task-3.
