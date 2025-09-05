# 📦 Installation Guide

## System Requirements
- Node.js 16.0 or higher
- npm 7.0 or higher (comes with Node.js)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Step-by-Step Installation

### 1. Check Prerequisites
```bash
# Check Node.js version
node --version

# Check npm version
npm --version
```

If Node.js is not installed, download from: https://nodejs.org/

### 2. Install Dependencies
```bash
# Navigate to project directory
cd client-list-table

# Install all dependencies
npm install
```

### 3. Start Development Server
```bash
# Start the application
npm run dev
```

### 4. Access Application
Open your browser and go to: http://localhost:3000

## Alternative Installation Methods

### Using Yarn
```bash
# Install yarn globally
npm install -g yarn

# Install dependencies
yarn install

# Start development server
yarn dev
```

### Manual Dependency Installation
If automatic installation fails, install dependencies manually:

```bash
# Core dependencies
npm install react@^18 react-dom@^18 next@14.0.0

# Drag and drop functionality
npm install @dnd-kit/core@^6.1.0 @dnd-kit/sortable@^8.0.0 @dnd-kit/utilities@^3.2.2

# UI and styling
npm install lucide-react@^0.294.0 clsx@^2.0.0 tailwind-merge@^2.0.0

# Development dependencies
npm install -D typescript@^5 @types/node@^20 @types/react@^18 @types/react-dom@^18
npm install -D autoprefixer@^10.0.1 postcss@^8 tailwindcss@^3.3.0
npm install -D eslint@^8 eslint-config-next@14.0.0
```

## Production Build

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm run start
```

## Troubleshooting

### Common Issues

#### Port 3000 Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

#### Permission Errors (Windows)
```bash
# Run as administrator or use:
npm install --no-optional
```

#### Cache Issues
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### TypeScript Errors
```bash
# Regenerate TypeScript definitions
npx next build
```

### Environment Variables
Create `.env.local` file if needed:
```
NEXT_PUBLIC_APP_NAME=Client List Table
```

## Verification Checklist

✅ Node.js installed (v16+)
✅ Dependencies installed successfully
✅ Development server starts without errors
✅ Application loads at http://localhost:3000
✅ Sort panel is visible on the left
✅ Client table displays 10 sample clients
✅ "Add Sort" button works
✅ Drag and drop functionality works
✅ Table sorts correctly with multiple criteria
✅ localStorage persistence works (refresh page test)

## Support

If you encounter issues:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure Node.js version compatibility
4. Try clearing browser cache
5. Restart the development server

The application should be fully functional and ready for demonstration once all installation steps are completed successfully.
