# Prohire Employment - Static MVP Website

This repository contains the code for a lightweight, static MVP website for Prohire Employment, a human-in-the-loop employment platform. The site is built with vanilla HTML, CSS (TailwindCSS via CDN), and JavaScript, making it fast, secure, and easily deployable.

## Core Technologies

*   **HTML5**
*   **TailwindCSS v3** (via CDN)
*   **Vanilla JavaScript (ES6+ Modules)**
*   **No frameworks** (e.g., React, Vue, Angular)

## Project Structure

*   `index.html`: The main and only HTML file, serving as the shell for the application.
*   `index.tsx`: The main JavaScript file (written in TypeScript) that handles client-side routing and dynamic page rendering.
*   `README.md`: This file.
*   `NEXT_STEPS.md`: A document outlining potential future enhancements.

## Setup Instructions

As this is a static website using a CDN for its primary dependency (TailwindCSS), there is no complex build setup required for local development.

1.  **Serve the directory:** You can use any simple local web server. If you have Python installed:
    ```bash
    # For Python 3
    python -m http.server
    ```
    If you have Node.js and `npx` installed:
    ```bash
    npx serve
    ```
2.  **Open in browser:** Navigate to `http://localhost:8000` (or the port specified by your server).

The site should load and function as expected. The `index.tsx` file is a TypeScript file but is written to be compatible with modern browsers that support ES6 modules, so for basic viewing, a build step might not even be necessary. For production, a simple TS compiler could be used to transpile to JS.

## Deployment Guide for Netlify

Deploying this static site to Netlify is straightforward.

1.  **Create a new site from Git:**
    *   Push this project's code to a GitHub, GitLab, or Bitbucket repository.
    *   Log in to your Netlify account.
    *   Click "New site from Git".
    *   Choose your Git provider and select the repository.

2.  **Configure build settings:**
    *   **Build command:** Leave this blank. Since we are not using a static site generator that requires a build step, no command is needed.
    *   **Publish directory:** Set this to the root directory of your project (or wherever your `index.html` is located). Usually, you can just put `.`.

3.  **Deploy:** Click "Deploy site". Netlify will deploy your files.

4.  **Form Handling:**
    *   The forms in this project are designed to work with Netlify Forms out of the box.
    *   Simply add the `data-netlify="true"` attribute to your `<form>` tags, which is already done in the code.
    *   Once deployed, any submissions to the Contact form will automatically appear in your Netlify site's "Forms" tab.

## Notes on Image Sources & Licensing

The images used in this MVP are sourced from **Unsplash**.

*   **License:** All photos on Unsplash can be used for free for commercial and non-commercial purposes.
*   **Attribution:** While not required, attributing the photographers is appreciated.

For a production application, it is recommended to replace these placeholder images with custom photography or licensed stock photos that align with the Prohire Employment brand identity. All current images are for demonstration purposes only.
