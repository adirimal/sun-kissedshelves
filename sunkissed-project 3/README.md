# Sunkissed Shelves 🌸

Your cozy personal media tracking app. Track books, movies, TV shows, and music — all in one beautiful place.

## Features

- 📚 Track books, movies, TV shows & music
- 🎨 Multiple color schemes
- 📖 Story Diaries journal with mood tracking
- 👯 Friend system with friend codes
- 📰 Monthly newsletter view (for subscribers)
- 🎯 Yearly reading goals
- 💾 Backup & restore your data
- 🖼️ Custom background support

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/sunkissed-shelves.git
cd sunkissed-shelves

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

## Deploying

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --build
```

## Tech Stack

- **React** — UI framework
- **Tailwind CSS** — Styling
- **Lucide React** — Icons
- **Vite** — Build tool

## Notes on Friend Codes

Friend codes work within the same browser session. For cross-device friend codes, a backend like Supabase is needed (coming soon!).

---

Made with 🌸 by Sunkissed Shelves
