# Smart Travel Web App

React web application for Smart Travel platform.

## Technology Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Zustand (state management)
- React Router
- Axios

## Getting Started

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000/api/v1
VITE_SOCKET_URL=http://localhost:5000
VITE_GOOGLE_MAPS_KEY=your-key
```

### Run Development Server

```bash
npm run dev
```

Visit http://localhost:3000

## Project Structure

```
src/
├── components/     # Reusable components
├── pages/          # Page components
├── stores/         # Zustand stores
├── App.tsx         # Main app component
└── main.tsx        # Entry point
```

## Available Scripts

```bash
npm run dev         # Start dev server
npm run build       # Build for production
npm run preview     # Preview production build
npm run lint        # Run ESLint
```

## Building for Production

```bash
npm run build
```

Output will be in `dist/` directory.

## Deployment

The app can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Example Vercel deployment:

```bash
vercel --prod
```
