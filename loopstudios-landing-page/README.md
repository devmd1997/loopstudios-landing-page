# Loopstudios Landing Page

This project is a responsive landing page for Loopstudios, a fictional company specializing in virtual reality projects. It was built as a front-end coding challenge to showcase skills in modern web development technologies.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)

## Overview

The landing page is designed to be fully responsive, providing an optimal viewing experience across a wide range of devices, from mobile phones to desktops. It features several sections including a hero header, an "About" section, a gallery of "Creations", and a footer.

## Features

-   **Fully Responsive Design**: Adapts to mobile, tablet, and desktop screen sizes using a combination of CSS media queries, the `<picture>` element, and React hooks.
-   **Interactive UI Elements**: Hover effects on creation items and links to enhance user experience.
-   **Component-Based Architecture**: Built with reusable React components for maintainability and scalability.
-   **Modern Styling**: Styled with Tailwind CSS, featuring a custom theme for colors, typography, and spacing defined in `globals.css`.

## Tech Stack

-   **Framework**: Next.js (with App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS
-   **UI Components**: React
-   **Responsiveness**: Material-UI `useMediaQuery` hook for component-level responsive logic.

## Project Structure

The project follows a standard Next.js App Router structure.

```
/src
├── app/
│   └── globals.css   # Global styles, custom Tailwind theme and utilities
├── components/
│   ├── About.tsx     # Component for the "About" section
│   └── Creations.tsx # Component for the "Our Creations" section
└── ...
```

-   **`src/app/globals.css`**: This file contains all the global styles for the application. It uses Tailwind's `@theme` and `@utility` directives to define a custom design system, including colors, fonts, text presets, and spacing.
-   **`src/components/`**: This directory holds the reusable React components.
    -   **`About.tsx`**: Renders the "The Leader in Interactive VR" section. It uses the HTML `<picture>` element for art direction, serving different images for mobile and desktop viewports.
    -   **`Creations.tsx`**: Renders the "Our Creations" grid. It dynamically maps over a list of creations and displays them. It uses the `useMediaQuery` hook from Material-UI to conditionally render elements and change image sources based on the screen size.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

-   Node.js (v18.x or later recommended)
-   npm, yarn, or pnpm

### Installation & Running

1.  Clone the repository:
    ```sh
    git clone https://github.com/your-username/loopstudios-landing-page.git
    ```
2.  Navigate to the project directory:
    ```sh
    cd loopstudios-landing-page
    ```
3.  Install NPM packages:
    ```sh
    npm install
    ```
4.  Run the development server:
    ```sh
    npm run dev
    ```
5.  Open http://localhost:3000 with your browser to see the result.