# Apex Week 1 Website Brief Form

## Project Overview

This project was my Week 1 assignment at **Apex Code Studio**. I built a six step website brief form using Next.js, TypeScript and Tailwind CSS.

The form guides users through questions about their business and website requirements. I started with the page layout, then worked on the form structure, shared state, validation, saving progress and generating a project summary.

## Key Features

- **Six Step Form:** Guides users through Business Details, Website Requirements, Target Audience, Content Readiness, Timeline and Budget, and Final Review.
- **Shared State and Validation:** Keeps the answers in one shared state and checks required fields before users move to the next step. Errors appear beside the relevant fields.
- **Saved Drafts:** Uses `localStorage` to save answers and the current step. Users can return to their progress after refreshing or reopening the page.
- **Final Summary:** Shows the information entered across all six steps. Users can return to a section using its Edit button.
- **Sharing Options:** Formats the answers into a project brief that users can copy, send through WhatsApp or open in an email.
- **Responsive Layout and Accessibility:** Includes layouts for desktop and mobile screens, visible keyboard focus styles, step information and screen reader announcements.
- **Theme Tokens:** Uses Tailwind CSS v4 custom colour variables to keep the interface styling consistent.

## Design Preview

### Desktop View

![Desktop Preview](./screenshots/screenshot_desktop.png)

### Mobile View

![Mobile Preview](./screenshots/screenshot_mobile.png)

## Tech Stack

- **Next.js:** App Router
- **React**
- **TypeScript**
- **Tailwind CSS v4**

## Getting Started

Clone the repository and install the dependencies:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the form.

## Development Progress and Time Log

*Note: Some sessions were not fully recorded because I forgot to start or pause my timer. I have marked those sessions as estimates instead of presenting them as exact times.*

- **Friday, Nov 27: Project Setup (`1h 30m`):** Initialized the Next.js project, explored Node.js basics, and refreshed Tailwind CSS knowledge.
- **Saturday, Nov 28: UI Exploration & Design (`2h 19m 58s`):** Tested sidebar layouts, visual hierarchy, and styling; pushed initial UI to GitHub and created the `brief-logic` branch.
- **Tuesday, Dec 1: Step Components (`~40m`):** Refined the layout and created the six individual step component files.
- **Wednesday, Dec 2: Form Structure (`1h+` approx.):** Continued building out inputs and options across the six steps.
- **Thursday, Dec 3: Logic, Persistence & Polish (`55m 21s`):** Wired up shared state, TypeScript props, field validation, `localStorage` auto-save, summary actions (Copy, WhatsApp, Email), accessibility attributes, and global theme tokens.

**Recorded session time:** `4h 45m 19s`

**Estimated session time:** `Approximately 1h 40m or more`

- **Typed State & Props Across Components:** Passing the `answers` object and `updateAnswers` handler with strict TypeScript types down into child step components took careful debugging, which solidified my understanding of React data flow and TypeScript interfaces.
- **Next.js & Tailwind CSS v4:** Getting back into Tailwind CSS especially using `@theme inline` custom color tokens—and structuring client components cleanly in Next.js.
- **Time Tracking:** Building consistent habits around starting and pausing my work timer while debugging.

## AI Assistance

I used AI as a learning and troubleshooting companion to understand TypeScript errors, explore Tailwind utility patterns, and review component structure while implementing and testing the project myself.
