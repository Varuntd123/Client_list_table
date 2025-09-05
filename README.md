# Client List Table - Multi-Sort Demo

A modern, responsive client list table with advanced multi-criteria sorting functionality built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Live Demo

**Repository**: [https://github.com/Varuntd123/Client_list_table](https://github.com/Varuntd123/Client_list_table)

## ✨ Features

- **Multi-criteria Sorting**: Add multiple sort criteria with intuitive sidebar panel
- **Real-time Updates**: Table updates instantly as you modify sort criteria
- **Persistent State**: Sort configuration saved to localStorage and URL parameters
- **Responsive Design**: Clean, modern UI matching reference design specifications
- **TypeScript**: Full type safety throughout the application
- **VS Code Ready**: Complete debugging and development setup included

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/Varuntd123/Client_list_table.git
cd Client_list_table
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run development server:**
```bash
npm run dev
```

4. **Open browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### Sort Configuration Panel
- **Left Sidebar**: Dedicated sort configuration panel
- **Add Sort Button**: Blue button to add new sort criteria
- **Field Selection**: Choose from Client ID, Name, Email, Status, Created At, Updated At
- **Direction Toggle**: Switch between Ascending/Descending
- **Remove Criteria**: Click × to remove individual criteria

### Features
- **Real-time Sorting**: Changes apply immediately
- **Multi-criteria Support**: Add up to 6 different sort fields
- **State Persistence**: Configuration saved across sessions
- **URL Sharing**: Sort state reflected in URL parameters

## 🏗️ Project Structure

```
client-list-table/
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind CSS imports
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Main page with Sort Configuration Panel
│   ├── components/
│   │   ├── ClientTable.tsx      # Data table component
│   │   └── ui/                  # Reusable UI components
│   ├── data/
│   │   └── mockClients.ts       # Sample client data
│   ├── hooks/
│   │   ├── useLocalStorage.ts   # localStorage persistence
│   │   └── useUrlParams.ts      # URL parameter sync
│   ├── lib/
│   │   ├── sorting.ts           # Multi-criteria sorting logic
│   │   └── utils.ts             # Utility functions
│   └── types/
│       └── client.ts            # TypeScript definitions
├── vscode-*.json                # VS Code configuration files
├── setup-vscode.bat             # Automated VS Code setup
└── README-VSCODE.md             # VS Code setup guide
```

## 🔧 VS Code Development

### Quick Setup
```bash
# Run automated setup
.\setup-vscode.bat

# Open in VS Code
code .
```

### Debugging
- **F5**: Start debugging (server-side, client-side, or full-stack)
- **Breakpoints**: Set breakpoints in TypeScript/React code
- **IntelliSense**: Full TypeScript and Tailwind CSS support

## 📋 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
3. Update `getFieldDisplayName` in `src/lib/sorting.ts`
4. Add the field to the table in `ClientTable.tsx`

### Styling
- Modify `src/app/globals.css` for global styles
- Update Tailwind classes in components for specific styling
- Customize the color scheme using CSS variables

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers (1024px+)
- Tablets (768px - 1023px)
- Mobile devices (320px - 767px)

## 🎬 Demo Features

- **10 sample clients** with realistic data
- **5 sortable fields**: Name, Email, Status, Created At, Updated At
- **3 status types**: Active, Inactive, Pending
- **Persistent state** that survives page refreshes
- **Smooth animations** for better user experience

## 🚀 Performance

- Efficient sorting algorithm that handles multiple criteria
- Optimized re-renders using React.useMemo
- Lightweight bundle size with tree-shaking
- Fast drag-and-drop with @dnd-kit's optimized algorithms

## 🔮 Future Enhancements

- [ ] Add search/filter functionality
- [ ] Implement pagination for large datasets
- [ ] Add export to CSV/Excel functionality
- [ ] Include column visibility toggles
- [ ] Add bulk actions (select multiple rows)
- [ ] Implement real-time data updates

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
