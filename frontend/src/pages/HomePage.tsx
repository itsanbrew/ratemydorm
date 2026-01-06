import { useQuery } from "@tanstack/react-query";
import { getDorms, getDormStats } from "../api";
import { DormCard } from "../components/DormCard";
import { Search, MapPin, Star, Users, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";

export function HomePage() {
  const { data: dorms = [], isLoading: dormsLoading, error: dormsError } = useQuery({
    queryKey: ["dorms"],
    queryFn: getDorms,
  });

  const { data: stats } = useQuery({
    queryKey: ["dorm-stats"],
    queryFn: getDormStats,
  });


  if (dormsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading dorms...</p>
        </div>
      </div>
    );
  }

  if (dormsError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Dorms</h2>
          <p className="text-muted-foreground mb-4">
            {dormsError instanceof Error ? dormsError.message : 'Unknown error occurred'}
          </p>
          <p className="text-sm text-muted-foreground">
            Check the browser console for more details.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2">Georgetown Dorm Reviews</h1>
            <p className="text-lg opacity-90 mb-6">
              Find your perfect home away from home
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search dorms..."
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      {stats && (
        <section className="py-8 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-2">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">{stats.total_dorms}</h3>
                <p className="text-muted-foreground">Dorms</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-2">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">{stats.total_rooms}</h3>
                <p className="text-muted-foreground">Rooms</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-2">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">{stats.total_reviews}</h3>
                <p className="text-muted-foreground">Reviews</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-2">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">4.2</h3>
                <p className="text-muted-foreground">Avg Rating</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Dorms Grid */}
      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">All Dorms</h2>
            <div className="flex gap-2">
              <Link
                to="/search"
                className="px-4 py-2 text-sm font-medium text-primary hover:text-primary/80"
              >
                Advanced Search
              </Link>
              <Link
                to="/leaderboard"
                className="px-4 py-2 text-sm font-medium text-primary hover:text-primary/80"
              >
                Leaderboard
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {dorms.map((dorm) => (
              <DormCard key={dorm.id} dorm={dorm} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

