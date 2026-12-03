# Apex Week 1 – Website Brief Form

## Project Overview

This project is my Week 1 assignment at **Apex Code Studio**. The goal was to build a clean, multi-step **Website Brief** form using Next.js, TypeScript, and Tailwind CSS—moving step by step from initial UI layout into shared state, validation, persistence, and a shareable project summary.

## Key Features

- **Six-Step Guided Flow:** Dedicated steps for Business Details, Website Requirements, Target Audience, Content Readiness, Timeline & Budget, and a Final Review summary.
- **Shared State & Validation:** Centralized `answers` state with per-step validation and inline error alerts so required fields aren't skipped.
- **Auto-Save Drafts (`localStorage`):** Automatically saves user progress so answers and the active step persist across page refreshes or closed tabs.
- **Interactive Final Summary:** Displays a structured overview of all entered answers with quick-jump **Edit** buttons for each section.
- **One-Click Sharing:** Generates a formatted project brief with a **Copy Brief** button alongside direct **WhatsApp** and **Email** links.
- **Theme Tokens & Accessibility:** Uses custom Tailwind v4 `@theme` color variables, responsive mobile/desktop navigation, `:focus-visible` keyboard outlines, and screen-reader announcements.

## Design Preview

### Desktop View
![Desktop Preview](./screenshots/screenshot_desktop.png)

### Mobile View
![Mobile Preview](./screenshots/screenshot_mobile.png)

## Tech Stack

- **Next.js** (App Router)
- **React**
- **TypeScript**
- **Tailwind CSS v4**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the form.

## Development Progress & Time Log

> *Note: A few sessions had unrecorded time when I forgot to start or pause my timer, so the log below only includes accurately recorded sessions.*

- **Friday, Nov 27 – Project Setup (`1h 30m`):** Initialized the Next.js project, explored Node.js basics, and refreshed Tailwind CSS knowledge.
- **Saturday, Nov 28 – UI Exploration & Design (`2h 19m 58s`):** Tested sidebar layouts, visual hierarchy, and styling; pushed initial UI to GitHub and created the `brief-logic` branch.
- **Tuesday, Dec 1 – Step Components (`~40m`):** Refined the layout and created the six individual step component files.
- **Wednesday, Dec 2 – Form Structure (`1h+` approx.):** Continued building out inputs and options across the six steps.
- **Thursday, Dec 3 – Logic, Persistence & Polish (`55m 21s`):** Wired up shared state, TypeScript props, field validation, `localStorage` auto-save, summary actions (Copy, WhatsApp, Email), accessibility attributes, and global theme tokens.

**Accurately Recorded Total:** `6h 25m 19s+`

## Challenges & Learning

- **Typed State & Props Across Components:** Passing the `answers` object and `updateAnswers` handler with strict TypeScript types down into child step components took careful debugging, which solidified my understanding of React data flow and TypeScript interfaces.
- **Next.js & Tailwind CSS v4:** Getting back into Tailwind CSS—especially using `@theme inline` custom color tokens—and structuring client components cleanly in Next.js.
- **Time Tracking:** Building consistent habits around starting and pausing my work timer while debugging.

## AI Assistance

I used AI as a learning and troubleshooting companion—to understand TypeScript errors, explore Tailwind utility patterns, and review component structure—while implementing and testing the project myself.
