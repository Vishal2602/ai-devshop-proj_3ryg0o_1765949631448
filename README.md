# PDF Tarot Reading App

A web application that transforms any PDF into a shareable document with a tarot-style "reading." Upload a PDF, get an animated three-card tarot reading (Past, Present, Future), and download your document with a mystical cover page.

## Features

- **Drag-and-Drop Upload** - Easy PDF upload with visual feedback
- **PDF Analysis** - Extracts title and keywords from your document
- **Three-Card Tarot Reading** - Past, Present, Future cards with interpretations
- **Aura Assignment** - Fun labels like "Focus Goblin" or "Deadline Phantom"
- **Animated Card Reveals** - Smooth flip animations powered by Framer Motion
- **PDF Export** - Download your document with a tarot-themed cover page

## Tech Stack

- **Frontend**: React 19 + Vite
- **Animations**: Framer Motion
- **PDF Handling**: pdfjs-dist, pdf-lib
- **File Upload**: react-dropzone

## Getting Started

```bash
# Install dependencies
cd client
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── hooks/        # Custom hooks
│   │   └── utils/        # Utility functions
│   └── public/           # Static assets
├── src/              # Backend source (if applicable)
└── docs/             # Documentation
```

## License

MIT
