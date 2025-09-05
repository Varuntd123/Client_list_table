# Client List Table - Multi-Sort Demo

A modern, responsive client list table with advanced multi-sort functionality and drag-and-drop priority ordering.

## 🚀 Features

- **Multi-Sort Capability**: Add multiple sort criteria with different priorities
- **Drag & Drop Reordering**: Change sort priority by dragging criteria up/down
- **Ascending/Descending Toggle**: Switch between sort directions with one click
- **Persistent Configuration**: Sort settings are saved to localStorage
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- **Smooth Animations**: Subtle transitions and hover effects

## 🛠️ Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **@dnd-kit** for drag-and-drop functionality
- **Lucide React** for icons

## 📦 Installation

1. Clone or download the project
2. Navigate to the project directory:
   ```bash
   cd client-list-table
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 How to Use

### Adding Sort Criteria
1. Click the "Add Sort" button in the Sort Configuration panel
2. Select the field you want to sort by (Name, Email, Status, Created At, Updated At)
3. Choose ascending or descending order

### Reordering Sort Priority
1. Grab the grip handle (⋮⋮) on any sort criterion
2. Drag it up or down to change its priority
3. Higher criteria in the list have higher priority

### Toggling Sort Direction
- Click the direction button (Ascending/Descending) to switch between asc/desc

### Removing Sort Criteria
- Click the X button on any criterion to remove it

## 🏗️ Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── select.tsx
│   ├── ClientTable.tsx      # Main table component
│   └── SortPanel.tsx        # Sort configuration panel
├── data/
│   └── mockClients.ts       # Mock client data
├── hooks/
│   └── useLocalStorage.ts   # localStorage persistence hook
├── lib/
│   ├── sorting.ts           # Sorting logic and utilities
│   └── utils.ts             # General utility functions
└── types/
    └── client.ts            # TypeScript type definitions
```

## 🎨 Key Components

### ClientTable
- Displays client data in a responsive table format
- Shows status badges with different colors
- Formats dates in a readable format

### SortPanel
- Manages sort criteria configuration
- Implements drag-and-drop reordering with @dnd-kit
- Provides intuitive controls for adding/removing criteria

### Multi-Sort Logic
- Applies multiple sort criteria in priority order
- Handles different data types (strings, dates, enums)
- Supports both ascending and descending directions

## 🔧 Customization

### Adding New Fields
1. Update the `Client` interface in `src/types/client.ts`
2. Add the field to `SortableField` type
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
