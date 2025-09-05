# VS Code Setup Guide

## Quick Start

1. **Open in VS Code:**
   ```bash
   code .
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Run Development Server:**
   ```bash
   npm run dev
   ```

4. **Open Browser:**
   Navigate to `http://localhost:3000`

## VS Code Configuration

### 1. Launch Configuration (Debugging)
Copy `vscode-launch.json` to `.vscode/launch.json`:
```bash
mkdir .vscode
copy vscode-launch.json .vscode\launch.json
```

### 2. Workspace Settings
Copy `vscode-settings.json` to `.vscode/settings.json`:
```bash
copy vscode-settings.json .vscode\settings.json
```

### 3. Recommended Extensions
Install these VS Code extensions for optimal development:

- **ES7+ React/Redux/React-Native snippets** - `dsznajder.es7-react-js-snippets`
- **Tailwind CSS IntelliSense** - `bradlc.vscode-tailwindcss`
- **TypeScript Importer** - `pmneo.tsimporter`
- **Auto Rename Tag** - `formulahendry.auto-rename-tag`
- **Prettier - Code formatter** - `esbenp.prettier-vscode`
- **ESLint** - `dbaeumer.vscode-eslint`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Debugging

### Server-side Debugging
1. Press `F5` or go to Run and Debug
2. Select "Next.js: debug server-side"
3. Set breakpoints in your code
4. Debug server-side React components and API routes

### Client-side Debugging
1. Start dev server: `npm run dev`
2. Press `F5` and select "Next.js: debug client-side"
3. Debug React components in Chrome DevTools

### Full Stack Debugging
1. Press `F5` and select "Next.js: debug full stack"
2. Debug both server and client code simultaneously

## Project Structure

```
client-list-table/
├── src/
│   ├── app/
│   │   └── page.tsx          # Main page with Sort Configuration
│   ├── components/
│   │   ├── ClientTable.tsx   # Data table component
│   │   └── ui/               # UI components
│   ├── data/
│   │   └── mockClients.ts    # Sample data
│   ├── hooks/                # Custom React hooks
│   ├── lib/                  # Utility functions
│   └── types/                # TypeScript definitions
├── public/                   # Static assets
└── package.json             # Dependencies and scripts
```

## Features

- ✅ Multi-criteria sorting with drag-and-drop priority
- ✅ Real-time table updates
- ✅ localStorage persistence
- ✅ URL parameter synchronization
- ✅ Responsive design with Tailwind CSS
- ✅ TypeScript support
- ✅ Clean component architecture

## Troubleshooting

### Port Already in Use
If port 3000 is busy:
```bash
npm run dev -- -p 3001
```

### TypeScript Errors
Restart TypeScript server:
- `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

### Missing Dependencies
Reinstall packages:
```bash
rm -rf node_modules package-lock.json
npm install
```
