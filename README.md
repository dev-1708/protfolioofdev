# Modern React Portfolio

A fully responsive, modern personal portfolio website built with React, Vite, Tailwind CSS (v4), and Framer Motion. This project features a clean glassmorphism UI, smooth animations, dynamic dark/light mode, and scroll functionality.

## Tech Stack
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4, custom utility classes (`glass`, `glass-dark`)
- **Animations**: Framer Motion
- **Icons**: React Icons (Fi, Fa, Si, Io)
- **Deployment**: Vercel ready

## Features
- 🌙 Dynamic Dark/Light mode toggle caching user preference
- ✨ Glassmorphism component design
- 🚀 Highly optimized build with Vite
- 🖱️ Smooth Anchor Scrolling
- 📄 Working 'Download CV' button
- 📱 Fully responsive across all devices (Mobile first approach)

## Getting Started Locally

### Prerequisites
Make sure you have Node.js (>= 18.x) installed on your machine.

### Installation

1. Navigate to the project directory:
   ```bash
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the URL provided in the terminal (usually `http://localhost:5173`).

## Generating for Production

To create an optimized production build, run:
```bash
npm run build
```
This will compile your CSS and JS bundles into the `dist/` directory, which can be deployed to any static host.

## How to Deploy on Vercel

Vercel provides seamless deployment for Vite projects.

1. Create an account on [Vercel](https://vercel.com/) and optionally install Vercel CLI.
2. If using the Vercel Dashboard:
   - Click **Add New** -> **Project**.
   - Import your linked GitHub repository containing this code.
   - Vercel will automatically detect `Vite` framework settings.
   - Set Build Command to `npm run build` and Output Directory to `dist`.
   - Click **Deploy**.
3. If using Vercel CLI:
   - Open your terminal inside the project directory and run:
     ```bash
     npx vercel
     ```
   - Follow the prompts to configure the project link.
   - Run `npx vercel --prod` to deploy to production.

## Folder Structure
```text
portfolio/
 ├── public/
 │    └── cv.pdf            # Add your real CV PDF here
 ├── src/
 │    ├── components/       # UI building blocks
 │    │     ├── Navbar.jsx
 │    │     ├── Hero.jsx
 │    │     ├── About.jsx
 │    │     ├── Achievements.jsx
 │    │     ├── Contact.jsx
 │    │     └── Footer.jsx
 │    ├── pages/            # View pages
 │    │     └── Home.jsx
 │    ├── index.css         # Tailwind directives and custom variables
 │    ├── App.jsx           # App wrapper with Theme and Background injection
 │    └── main.jsx          # React Entry
 ├── vite.config.js         # Vite configuration including @tailwindcss/vite
 └── package.json           # Dependencies and Scripts
```
