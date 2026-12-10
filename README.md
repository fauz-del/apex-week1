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

- **Friday, November 27: Project Setup (1h 30m):** Created the Next.js project, practised Node.js basics and refreshed my knowledge of Tailwind CSS.
- **Saturday, November 28: UI Exploration and Design (2h 19m 58s):** Explored different sidebar layouts, text placement and visual hierarchy before settling on the interface design. Pushed the initial UI to GitHub and created the `brief-logic` branch.
- **Tuesday, December 1: Step Components (approximately 40m):** Made small layout changes and created the six individual step component files.
- **Wednesday, December 2: Form Structure (1h+ approximately):** Continued building the form inputs and answer options across the six steps.
- **Thursday, December 3: Form Logic and Polish (55m 21s):** Worked on shared state, TypeScript props, field validation, saving drafts with `localStorage`, summary actions, accessibility attributes and global theme tokens.

**Recorded session time:** `4h 45m 19s`

**Estimated session time:** `Approximately 1h 40m or more`

**Combined working time:** `Approximately 6h 25m 19s or more`

## Challenges and Learning

- **Sharing Data Between Components:** Passing the `answers` object and `updateAnswers` function into the individual step components helped me understand how React manages shared state and how TypeScript checks the data passed between components.
- **Next.js and Tailwind CSS:** I had to become familiar with structuring client components in Next.js and using Tailwind CSS v4 theme variables to manage the project's colours.
- **Saving User Progress:** Adding `localStorage` helped me understand how a form can retain information after a page refresh instead of making users start again.
- **Accessibility:** Working on keyboard focus, step information and screen reader announcements made me consider how people interact with the form beyond using a mouse.
- **Time Tracking:** I learned that I need to start and pause my timer consistently so my work records are more reliable.

## AI Assistance

I used AI to help me understand errors, explore possible solutions and get explanations of unfamiliar TypeScript and Tailwind CSS concepts.

When I needed a starting point, I used AI suggestions as a reference, then worked through the code, made changes and tested the implementation myself. My aim was to understand what I was building rather than simply copy code without knowing how it worked.
