# ARCHITECTURE.md - Lumina Quotes

This document outlines the technical structure and data flow of the Lumina Quotes personal affirmation application.

## 1. System Overview
Lumina Quotes is a client-side only (Serverless) web application. It follows a "Local-First" architectural pattern, ensuring that user data remains private and stored exclusively on the user's device.

## 2. Component Architecture
The application is structured into three main logical layers:

### A. UI / View Layer (React/Tailwind)
- **Creator Component:** Handles user input, real-time styling previews, and the dynamic rendering of the affirmation card.
- **Gallery Component:** Manages the grid layout of saved items and provides filtering/deletion controls.
- **Common UI:** Shared components like Modals, Buttons (with glassmorphism styles), and Icons.

### B. Logic & Services Layer
- **Storage Service:** A wrapper around `window.localStorage` that handles serialization (JSON.stringify) and deserialization (JSON.parse).
- **Export Service:** Utilizes `html2canvas` to capture DOM nodes and convert them into downloadable image blobs.
- **Theme Engine:** A small utility to map preset gradient strings to CSS classes.

### C. Data Layer (Persistence)
- **LocalStorage Schema:**
  ```json
  [
    {
      "id": "uuid-v4",
      "text": "I am capable of achieving my goals.",
      "author": "Self",
      "style": {
        "gradient": "bg-gradient-to-br from-pink-500 to-orange-400",
        "font": "font-serif",
        "align": "text-center"
      },
      "createdAt": "2023-10-27T10:00:00Z"
    }
  ]