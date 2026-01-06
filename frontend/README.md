# Georgetown Dorm Review Frontend

A modern React frontend for the Georgetown Dorm Review application, built with Vite, TailwindCSS, and shadcn/ui components.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Backend API running on http://localhost:8000

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at http://localhost:5173

## 🏗️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui + Radix UI primitives
- **Icons**: Lucide React
- **Data Fetching**: TanStack Query (React Query)
- **HTTP Client**: Axios
- **Routing**: React Router v6

## 📱 Features

### 🏠 Home Page (`/`)
- Dorm overview with statistics
- Search bar for quick dorm lookup
- Grid of all available dorms
- Links to advanced search and leaderboard

### 🏢 Dorm Profile Page (`/dorms/:id`)
- Detailed dorm information
- Room types and features
- Reviews and ratings
- Review submission form
- Tabbed interface for easy navigation

### 🏆 Leaderboard Page (`/leaderboard`)
- Top rated dorms
- Most fun dorms (based on review keywords)
- Most reviewed dorms
- Interactive ranking system

### 🔍 Search Page (`/search`)
- Advanced filtering by:
  - Dorm style (Residence Hall, Apartment, etc.)
  - Location (North Campus, South Campus, etc.)
  - Room features (AC, Kitchen, Private Bath)
  - Capacity (1-4 people)
- Real-time search results
- Filter badges for active filters

## 🎨 UI Components

### Core Components
- **DormCard**: Displays dorm info with ratings and quick actions
- **RoomCard**: Shows room details, features, and floor plans
- **ReviewCard**: Individual review display with ratings and timestamps
- **ReviewForm**: Interactive form for submitting new reviews

### UI Library
- Built on shadcn/ui components
- Consistent design system
- Accessible and responsive
- Dark/light mode support

## 🔌 API Integration

The frontend connects to the FastAPI backend with:
- Automatic data fetching and caching
- Optimistic updates for better UX
- Error handling and loading states
- Type-safe API calls with TypeScript

### API Endpoints Used
- `GET /dorms` - List all dorms
- `GET /dorms/:id` - Get dorm with rooms
- `GET /rooms` - List all rooms
- `GET /reviews` - List reviews
- `POST /reviews` - Create new review
- `GET /stats/dorms` - Get statistics

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── DormCard.tsx    # Dorm display card
│   ├── RoomCard.tsx    # Room display card
│   ├── ReviewCard.tsx  # Review display card
│   └── ReviewForm.tsx  # Review submission form
├── pages/              # Main application pages
│   ├── HomePage.tsx    # Landing page
│   ├── DormPage.tsx    # Individual dorm page
│   ├── LeaderboardPage.tsx # Rankings page
│   └── SearchPage.tsx  # Search and filter page
├── api/                # API integration
│   └── index.ts        # API client functions
├── types/              # TypeScript type definitions
│   └── index.ts        # Shared types
├── lib/                # Utility functions
│   └── utils.ts        # Helper utilities
├── App.tsx             # Main app component
└── main.tsx           # Application entry point
```

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interactions

### Performance
- Code splitting with React.lazy
- Optimized bundle size
- Efficient data fetching with React Query

### Accessibility
- WCAG 2.1 compliant
- Keyboard navigation
- Screen reader support
- High contrast support

### Developer Experience
- TypeScript for type safety
- ESLint and Prettier for code quality
- Hot module replacement
- Comprehensive error boundaries

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Environment Variables

Create a `.env` file for environment-specific configuration:

```env
VITE_API_BASE_URL=http://localhost:8000
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

### Code Style

The project uses:
- ESLint for code linting
- Prettier for code formatting
- TypeScript for type checking
- TailwindCSS for styling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.