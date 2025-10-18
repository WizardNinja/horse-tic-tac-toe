# Tech Stack

## Framework & Runtime
- **Application Framework:** Express.js (Node.js web framework for backend API)
- **Language/Runtime:** Node.js (JavaScript runtime for server-side logic)
- **Package Manager:** npm (Node package manager)

## Frontend
- **JavaScript Framework:** Vue 3 (progressive JavaScript framework with Composition API)
- **Build Tool:** Vite (fast, modern frontend build tool with HMR)
- **Templating:** Pug (clean, whitespace-sensitive HTML templating)
- **CSS Preprocessor:** Stylus (expressive, dynamic stylesheet language)
- **UI Components:** Custom Vue 3 components (no external component library)

## Database & Storage
- **Database:** MongoDB (NoSQL document database for game statistics and records)
- **ODM:** Mongoose (elegant MongoDB object modeling for Node.js)
- **Data Storage:** Game statistics, player records, match history, timestamps

## Testing & Quality
- **Test Framework:** Vitest (recommended - fast unit testing for Vite projects) or Jest
- **E2E Testing:** Cypress or Playwright (optional, for comprehensive game flow testing)
- **Linting/Formatting:** ESLint with Vue plugin, Prettier for consistent code style
- **Type Safety:** Consider TypeScript integration for improved developer experience (optional)

## Development Tools
- **Hot Module Replacement:** Vite HMR for instant frontend updates
- **Dev Server:** Vite dev server (frontend), nodemon or tsx-watch (backend)
- **Environment Variables:** dotenv for configuration management
- **Version Control:** Git with clear commit messages and feature branches

## Deployment & Infrastructure
- **Hosting Options:**
  - Frontend: Vercel, Netlify, or GitHub Pages (static hosting)
  - Backend: Heroku, Railway, Render, or DigitalOcean (Node.js hosting)
  - Database: MongoDB Atlas (managed cloud MongoDB)
- **CI/CD:** GitHub Actions (optional, for automated testing and deployment)
- **Environment Management:** Separate dev, staging, and production environments

## Third-Party Services
- **Database Hosting:** MongoDB Atlas (free tier suitable for personal project)
- **Image Assets:** Custom horse-themed graphics and images (local or CDN)
- **Fonts:** Google Fonts or system fonts for typography
- **Monitoring:** Consider Sentry for error tracking (optional for production)

## Development Workflow
- **Frontend Development:** `npm run dev` with Vite for hot-reloading Vue app
- **Backend Development:** `nodemon` or `node --watch` for auto-restarting Express server
- **Database Connection:** Local MongoDB for development, Atlas for production
- **Proxy Setup:** Vite proxy configuration to route API calls to Express backend during development

## Architecture Notes
- **Separation of Concerns:** Clear separation between frontend (Vue/Vite) and backend (Express) with RESTful API communication
- **Component Structure:** Modular Vue 3 components using Composition API for game board, cells, statistics dashboard
- **State Management:** Vue's reactive state for game logic; consider Pinia if complexity grows (currently unnecessary for tic-tac-toe)
- **API Design:** RESTful endpoints for game operations (POST /games, GET /games/stats, etc.)
- **Styling Strategy:** Stylus for scoped component styles with horse theme design system variables
