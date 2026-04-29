# Elite Car Showroom

A premium luxury car showroom React application with a dark theme, glassmorphism design, and smooth animations.

## Features

- **Luxury Design**: Dark theme with gold accents and glassmorphism effects
- **Responsive**: Fully responsive design for mobile, tablet, and desktop
- **Animations**: Smooth transitions and hover effects using Framer Motion
- **Authentication**: Simple username-based login system
- **Car Management**: Display luxury cars with filtering and search
- **Routing**: React Router for navigation between pages

## Tech Stack

- React 18
- React Router DOM
- Framer Motion
- Pure CSS
- Vite

## Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and visit `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Navbar.js
│   ├── CarCard.js
│   └── Filter.js
├── pages/
│   ├── Home.js
│   ├── About.js
│   ├── Services.js
│   ├── Contact.js
│   ├── Profile.js
│   └── Login.js
├── context/
│   ├── AuthContext.js
│   └── CarContext.js
├── reducer/
│   └── carReducer.js
├── App.jsx
├── main.jsx
└── styles.css
```

## Usage

- Browse luxury cars on the home page
- Use the search and filter functionality
- Login with any username to access profile
- Navigate between different sections using the navbar

## Build for Production

```bash
npm run build
```

## License

This project is for educational purposes.