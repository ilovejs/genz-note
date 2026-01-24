# ⚡ GenZ Note: Agent Guide

Welcome, Agent! This document provides everything you need to know to effectively contribute to **GenZ Note**—a vibrant, high-energy note-taking application designed for the next generation.

## 🚀 Project Overview

**GenZ Note** is more than just a note-taking app; it's a visual experience. It utilizes a **Neo-Brutalist** aesthetic characterized by bold colors, thick black borders, and hard shadows.

- **Vibe**: Energetic, Bold, Raw, Authentic.
- **Goal**: Make note-taking and learning feel like playing a game or scrolling through a well-designed social feed.

---

## 🛠 Tech Stack

- **Framework**: [React 18](https://reactjs.org/)
- **Mobile Foundation**: [Ionic React](https://ionicframework.com/docs/react) (v8.0.0+)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Ionicons](https://ionicons.com/)
- **Testing**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

---

## 📂 Architecture & File Structure

The project follows a feature-based organization to keep domain logic isolated.

```text
src/
├── components/         # Shared UI components (Neo-style atoms/molecules)
│   ├── NeoButton.tsx
│   ├── NeoCard.tsx
│   └── MochiMascot.tsx
├── features/           # Domain-specific logic and components
│   ├── dashboard/      # Feed, streaks, search
│   └── note-details/   # Audio player, transcripts, AI summaries
├── pages/              # Top-level route components
│   ├── Home.tsx
│   ├── NoteDetails.tsx
│   └── ImportNotes.tsx
├── theme/              # Global CSS and Ionic theme variables
├── App.tsx             # Main entry point & Routing
└── main.tsx            # React DOM mounting
```

---

## 🎨 Design System & Patterns

### Neo-Brutalist Foundation
Every UI element should follow these core styling principles:
- **Borders**: Always use `border-black`. Standard thickness is `border-4` or `border-3`.
- **Shadows**: Use custom "hard" shadows: `shadow-hard`, `shadow-hard-lg`, or `shadow-hard-sm`.
- **Corners**: Rounded but not too much (`rounded-xl` or `rounded-2xl`).
- **Interaction**: Elements should "press" down on click (`active:translate-x-[2px] active:translate-y-[2px] active:shadow-none`).

### Color Palette
Use these custom Tailwind classes:
- 🟨 `bg-neo-yellow` (#FFDE00)
- 🟥 `bg-neo-pink` (#FF1493)
- 🟦 `bg-neo-blue` (#00C2FF)
- 🟩 `bg-neo-lime` (#B8FF00)
- 🟧 `bg-neo-orange` (#FF6B00)
- 🟪 `bg-neo-purple` (#9D4EDD)

### Base Components

#### 1. NeoCard
A container for almost everything.
```tsx
import { NeoCard } from '../components/NeoCard';

<NeoCard color="yellow" className="p-4">
  <h2 className="text-xl font-bold">Yo, check this out!</h2>
  <p>Some vibey content goes here.</p>
</NeoCard>
```

#### 2. NeoButton
Interactive buttons with variants.
```tsx
import { NeoButton } from '../components/NeoButton';

// Primary (Lime)
<NeoButton variant="primary">Save Note</NeoButton>

// Secondary (White/Black)
<NeoButton variant="secondary">Cancel</NeoButton>

// Icon only
<NeoButton variant="icon" icon={add} />
```

---

## ⌨️ Coding Standards

- **Component Structure**: Use Functional Components (`React.FC`).
- **TypeScript**: Always define prop interfaces. Use strict typing for event handlers.
- **Class Names**: Use `clsx` and `twMerge` (via a utility or directly) to handle conditional classes.
- **State Management**: Prefer local state or Context API for cross-component state.
- **Ionic Integration**: Use `IonPage`, `IonContent`, `IonHeader` for page layouts to ensure native-like behavior on mobile devices.

---

## 🔄 Development Workflow

| Command | Action |
| :--- | :--- |
| `npm run dev` | Spins up the Vite dev server. |
| `npm run build` | Runs TypeCheck and builds the production app. |
| `npm run lint` | Checks code against ESLint rules. |
| `npm test` | Runs the test suite using Vitest. |

---

## 🤖 Agent Contribution Tips

1. **Stay Vibey**: When writing copy or UI text, keep it casual but clear. Use Gen Z slang sparingly and appropriately.
2. **Check the Shadow**: Always ensure new interactive elements have the `shadow-hard` class and the active "press" effect.
3. **Ionic Layouts**: When creating a new page, wrap it in `<IonPage>` and `<IonContent>` to maintain the correct scroll behavior.
4. **Tailwind First**: Avoid writing raw CSS. Most styling needs are covered by the extended Tailwind config.
5. **Responsive Design**: Test layouts for mobile-first views, as this is primarily a mobile-targeted app.
