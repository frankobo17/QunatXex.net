# QunatXex.net

A modern cryptocurrency exchange platform with Vercel Web Analytics integration.

## Features

- 🚀 Modern web application built with Vite
- 📊 Vercel Web Analytics integration for real-time insights
- 🎨 Responsive design
- ⚡ Fast build and development experience

## Vercel Web Analytics

This project has Vercel Web Analytics properly configured using the `@vercel/analytics` package. The analytics are initialized in `main.js` using the `inject()` function, which runs on the client side to collect:

- Page views
- Web vitals (LCP, FID, CLS, etc.)
- User engagement metrics

### Analytics Integration

The analytics integration is implemented in `main.js`:

```javascript
import { inject } from '@vercel/analytics';

// Initialize Vercel Web Analytics
inject();
```

This approach works for vanilla JavaScript/HTML sites and ensures analytics tracking begins as soon as the application loads.

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, pnpm, yarn, or bun package manager

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Build

Create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## Deployment

This project is configured for deployment on Vercel:

1. Connect your repository to Vercel
2. Vercel will automatically detect the configuration from `vercel.json`
3. Enable Web Analytics in your Vercel project dashboard (Analytics tab)
4. Deploy your application

After deployment, analytics will automatically start tracking:
- Visit your Vercel dashboard
- Navigate to your project's Analytics tab
- View real-time and historical analytics data

## Project Structure

```
.
├── index.html          # Main HTML file
├── main.js            # Application entry point with analytics
├── styles.css         # Styling
├── package.json       # Dependencies and scripts
├── vite.config.js     # Vite configuration
├── vercel.json        # Vercel deployment configuration
└── README.md          # This file
```

## Technologies

- **Vite** - Build tool and dev server
- **@vercel/analytics** - Web analytics integration
- **ESLint** - Code linting
- Vanilla JavaScript (ES Modules)

## License

ISC
