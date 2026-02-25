
# Blueprint: Series Bible Web Application

## Overview

This project is a web application designed to serve as a "Series Bible" (תנ"ך סדרה) for authors writing a series of books, with a special focus on the Hebrew language and a structured, AI-assisted creative process. The application will help the author manage and maintain consistency in characters, world-building, plot, and more, across multiple installments of their series.

## Core Features & Design

### 1. **Aesthetics & User Experience (RTL)**
- **Modern & Intuitive UI:** The application will feature a clean, visually balanced layout with polished styles, making it easy and enjoyable to use.
- **Hebrew First (RTL):** The entire interface will be designed for Right-to-Left (RTL) reading and writing, ensuring a natural experience for Hebrew-speaking users.
- **Responsive Design:** The app will be fully responsive, working seamlessly on both desktop and mobile devices.
- **Visual Elements:** The design will incorporate modern typography, a vibrant color palette, subtle textures, and meaningful iconography to enhance understanding and navigation.

### 2. **The "Series Bible" Dashboard**
This is the central hub of the application. It will be organized into clear sections:
- **Characters (דמויות):** A card-based gallery to manage all characters, including their names, ages, backstories, and relationships.
- **World Rules (חוקי העולם):** A dedicated section to document the rules, physics, magic systems, and lore of the fictional universe.
- **Plot Summary (תקציר עלילה):** A chronological overview of the plot, broken down by book and chapter, to easily track the story's progression.
- **Locations (מקומות):** A section to describe key locations and settings within the story world.

### 3. **Structured Writing Workflow**
The application will guide the author through a structured writing process with dedicated modules:
- **Ideation (סיעור מוחות):** A space to brainstorm and generate ideas for plot twists, character arcs, and new storylines.
- **Outlining (תכנון):** Tools to create and manage structured outlines for each chapter.
- **Writing & Expansion (כתיבה והרחבה):** A focused writing environment where the author can expand on scenes.
- **To-Do Lists (רשימות מטלות):** A new feature to create and manage task lists for books, chapters, or characters.

## Current Plan: Develop Characters Page & To-Do Feature

1.  **Create Characters Page:**
    *   Create a new route and page file at `src/app/characters/page.tsx`.
    *   Design a gallery layout to display multiple character cards.
    *   Each card will show a character's image, name, and a short description.
    *   Add a button to allow users to add a new character.

2.  **Create Character Card Component:**
    *   Build a reusable component for displaying individual characters (`src/components/CharacterCard.tsx`).

3.  **Create To-Do List Component & Feature:**
    *   Develop a reusable `TodoList` component in `src/components/TodoList.tsx`.
    *   This component will allow adding, editing, and marking tasks as complete.
    *   Integrate the `TodoList` component into the new Characters page, allowing the author to manage development tasks for each character (e.g., "Write backstory," "Define relationship with...", "Flesh out motivation").

4.  **Update Navigation:**
    *   Add a link to the new "Characters" page in the main header.
    *   Create a new card on the main dashboard to link to the Characters page.
