# ParkVista — National Park Explorer & Trip Planner

ParkVista is a premium, nature-inspired, commercial-grade travel and nature exploration platform. Built using React, React Router, Context API, and Vanilla CSS, it enables travelers to discover US National Parks, monitor live coordinate-based weather conditions, manage custom travel itineraries, and save favorite destinations.

![ParkVista Banner](https://images.unsplash.com/photo-1426604966848-d7adac402bff?q=80&w=1200)

## Features

- **Dynamic Exploration & Filtering**: Search all parks by name, state code, activities, or keywords. Filter cards instantly using quick-chips (e.g., Hiking, Camping, Wildlife, Waterfalls, Desert, Beach, etc.).
- **Live Weather Integration**: Queries coordinate-specific temperature, apparent temperature ("feels like"), humidity, and wind speed dynamically using the keyless **Open-Meteo API**.
- **Comprehensive Trip Planner (CRUD)**: Create, view, edit, and delete travel itineraries. Includes robust validation checking travel dates, budget limits, and duration counts.
- **Persistent Favorites**: Save preferred parks to a persistent favorites list stored directly in the browser's `localStorage`.
- **High-Fidelity Local Database**: Runs entirely offline-first using a preloaded database of 12 prominent parks (Yellowstone, Yosemite, Grand Canyon, Zion, Acadia, Glacier, Great Smoky Mountains, Rocky Mountain, Olympic, Joshua Tree, Grand Teton, and Bryce Canyon).
- **Premium Aesthetics**: Smooth micro-interactions, responsive mobile drawer menu, custom animated nature illustrations, skeleton loaders, and a consistent forest-green-to-emerald design language.
- **Accessible (a11y) & SEO Optimized**: Built using semantic HTML, ARIA labels, and proper heading hierarchies, featuring a responsive layout tested from 320px up to 1920px viewports.

---

## Folder Structure

Following a modular React project architecture:

```
ParkVista/
├── public/
│   └── favicon.svg       # Nature tree favicon branding
├── src/
│   ├── assets/           # Static images and visual resources
│   ├── components/       # Reusable layout and widget components
│   │   ├── Navbar.jsx    # Sticky navigation header & mobile drawer
│   │   ├── Footer.jsx    # Project footer & newsletter signups
│   │   ├── ParkCard.jsx  # Standard card with tags & status badges
│   │   ├── TripCard.jsx  # Scheduled travel itinerary card
│   │   ├── TripForm.jsx  # Travel planning modal with input validation
│   │   ├── WeatherWidget.jsx # Coordinates weather dashboard
│   │   ├── SkeletonCard.jsx  # Shimmer loading skeleton
│   │   └── EmptyState.jsx    # Fallback illustrations & CTA actions
│   ├── context/          # State management
│   │   └── ParkContext.jsx   # Global context for favorites and trips
│   ├── pages/            # View components mapped to routes
│   │   ├── Home.jsx      # Dashboard with hero search & SVG illustrations
│   │   ├── Explore.jsx   # Search lists with sorting and activity chips
│   │   ├── Details.jsx   # Full descriptions, directions, and action items
│   │   ├── Favorites.jsx # User bookmarked lists
│   │   ├── TripPlanner.jsx   # Travel itinerary planner
│   │   └── NotFound.jsx  # Nature-themed 404 page
│   ├── services/         # API & local database structures
│   │   └── api.js        # Fallback database and API query layers
│   ├── index.css         # Global design tokens, resets, and animations
│   ├── App.jsx           # Routing configuration and layout wraps
│   └── main.jsx          # React app DOM mounting point
├── package.json          # Node dependencies list
├── vite.config.js        # Vite configuration script
└── index.html            # Entry HTML document with SEO meta tags
```

---

## Technologies Used

- **Vite** — High-performance build tool chain
- **React.js (v18+)** — UI component framework
- **React Router (v6+)** — Multi-page routing controller
- **Context API** — Global state management and Local Storage synchronization
- **Lucide React** — Premium nature-inspired SVG vector icons
- **Vanilla CSS3** — Flexbox, CSS Grid, variables, glassmorphism, and keyframe animations

---

## API Information

1. **Open-Meteo API**
   - Base URL: `https://api.open-meteo.com/v1/`
   - Purpose: Coordinates-based live weather tracking.
   - Status: Active out-of-the-box (Keyless, free public access).

---

## Installation & Development

To run the application locally for active development:

1. **Clone the repository and navigate to the directory**:
   ```bash
   cd ParkVista
   ```

2. **Install Node modules**:
   ```bash
   npm install
   ```

3. **Start the local dev server**:
   ```bash
   npm run dev
   ```
   *Open `http://localhost:5173` in your browser.*

---

## Production Build & Deployment

To generate an optimized bundle:

1. **Build the project**:
   ```bash
   npm run build
   ```
   *This compiles assets and generates a self-contained `dist/` directory.*

2. **Preview the built bundle locally**:
   ```bash
   npm run preview
   ```

### Netlify Deployment Steps

The generated `dist` folder is fully compiled and ready to deploy straight to **Netlify**:

#### Option A: Drag and Drop (Easiest)
1. Build the project locally to compile the `dist/` folder.
2. Log into your [Netlify Dashboard](https://app.netlify.com/).
3. Navigate to **Sites** and scroll to the bottom.
4. Drag and drop the `dist/` folder directly into the upload area.
5. Your site is instantly live!

#### Option B: Connected Git Repository
1. Push this codebase to a GitHub, GitLab, or Bitbucket repository.
2. In Netlify, click **Add new site** &rarr; **Import an existing project**.
3. Choose your Git provider and authorize access.
4. Select the repository and configure the build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click **Deploy Site**. Netlify will build and deploy changes automatically on every git push.

---

## Future Improvements

- **Interactive Trail Map Routing**: Embed Leaflet or Mapbox interactive maps showing trail lengths.
- **Offline PWA support**: Cache park details using service workers for usage deep in wilderness valleys.
- **User Reviews**: Add review logs for hikers to post trail feedback locally.

---

## License

This project is licensed under the MIT License - see the LICENSE details for info.

## Author

Developed with passion for wildlife preservation and open-source nature exploration.
