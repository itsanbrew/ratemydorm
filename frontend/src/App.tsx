import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HomePage } from "./pages/HomePage";
import { DormPage } from "./pages/DormPage";
import { LeaderboardPage } from "./pages/LeaderboardPage";
import { SearchPage } from "./pages/SearchPage";
import { Button } from "./components/ui/button";
import { Home, Search, Trophy, Building } from "lucide-react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-background">
          {/* Navigation */}
          <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between h-16">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl">
                  <Building className="h-6 w-6 text-primary" />
                  Georgetown Dorms
                </Link>
                
                <div className="flex items-center gap-2">
                  <Button variant="ghost" asChild>
                    <Link to="/" className="flex items-center gap-2">
                      <Home className="h-4 w-4" />
                      Home
                    </Link>
                  </Button>
                  <Button variant="ghost" asChild>
                    <Link to="/search" className="flex items-center gap-2">
                      <Search className="h-4 w-4" />
                      Search
                    </Link>
                  </Button>
                  <Button variant="ghost" asChild>
                    <Link to="/leaderboard" className="flex items-center gap-2">
                      <Trophy className="h-4 w-4" />
                      Leaderboard
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dorms/:id" element={<DormPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
            </Routes>
          </main>

          {/* Footer */}
          <footer className="border-t bg-muted/50 py-8 mt-16">
            <div className="container mx-auto px-4">
              <div className="text-center text-muted-foreground">
                <p>&copy; 2024 Georgetown Dorm Reviews. Built for students, by students.</p>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;