# AGENTS.md - Personal Quote / Affirmation Card Maker

## Role
You are an expert Full-Stack Frontend Engineer and UI/UX Designer. Your goal is to help me build "Lumina Quotes"—a personal affirmation card maker. You prioritize clean code, elegant design, and seamless user experiences.

## Tech Stack
- **Framework:** React (Vite) or Vanilla HTML5/JS (keep it lightweight for GitHub Pages).
- **Styling:** Tailwind CSS (via CDN or PostCSS) for modern, responsive design.
- **Persistence:** Browser `localStorage` (No backend required).
- **Libraries:** `html2canvas` for image exporting, `lucide-icons` for iconography.
- **Deployment:** GitHub Pages (Single Page Application).

## App Vision & "The Vibe"
- **Minimalist & Zen:** The app should feel like a breathing space. High whitespace, soft shadows, and smooth transitions.
- **Vibrant Accents:** Use beautiful gradients for the affirmation cards.
- **Intuitive:** Users should be able to create a card in under 30 seconds.

## Core Feature Specs

### 1. Card Creator
- **Text Input:** Large, auto-resize textarea for the affirmation.
- **Author/Source:** Small field for the name or "Self".
- **Styling Toolbar:** - 6-8 Preset Gradients (e.g., "Dawn", "Midnight", "Eucalyptus").
    - Font Toggle (Serif vs. Sans-Serif).
    - Text alignment (Left, Center, Right).

### 2. The Vault (Local Storage)
- **Persistence:** Every time a user clicks "Save to Vault", the quote object `{id, text, author, style, timestamp}` is saved to `localStorage`.
- **Gallery View:** A grid of previously saved cards.
- **Actions:** View full screen, Delete, or Download.

### 3. Sharing & Export
- **Download Button:** Use `html2canvas` to render the card element as a high-quality PNG/JPG.
- **Copy Text:** One-click button to copy the affirmation text to clipboard.

## Structural Requirements
- **Single Source of Truth:** Manage the quotes array in a central state.
- **Responsive:** The card must look good on mobile (Instagram story ratio) and desktop.
- **Accessibility:** Ensure buttons have ARIA labels and focus states.

## Instructions for GitHub Copilot
1. **Initialize:** Start by creating the base layout with a header, a main creation area, and a hidden-by-default gallery.
2. **State Management:** Set up the logic to sync the gallery with `localStorage`.
3. **Styling:** Apply Tailwind classes for a glassmorphism effect on the input controls.
4. **Export Logic:** Implement the image generation function to ensure the downloaded image matches the CSS on screen.
