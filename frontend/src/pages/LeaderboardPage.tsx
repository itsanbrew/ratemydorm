import { useQuery } from "@tanstack/react-query";
import { getDorms, getReviews } from "../api";
// import { DormCard } from "../components/DormCard";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Trophy, Heart, TrendingUp } from "lucide-react";
import type { Dorm } from "../types";
import { useMemo } from "react";

export function LeaderboardPage() {
  const { data: dorms = [], isLoading: dormsLoading } = useQuery({
    queryKey: ["dorms"],
    queryFn: getDorms,
  });

  const { data: allReviews = [] } = useQuery({
    queryKey: ["all-reviews"],
    queryFn: () => getReviews(),
  });

  const leaderboards = useMemo(() => {
    if (!dorms.length || !allReviews.length) {
      return {
        topRated: [],
        mostFun: [],
        mostReviewed: [],
      };
    }

    // Calculate average ratings for each dorm
    const dormStats = dorms.map(dorm => {
      const dormReviews = allReviews.filter(review => review.dorm_id === dorm.id);
      const averageRating = dormReviews.length > 0 
        ? dormReviews.reduce((sum, review) => sum + review.rating, 0) / dormReviews.length 
        : 0;
      
      return {
        ...dorm,
        averageRating,
        reviewCount: dormReviews.length,
        funKeywords: dormReviews.filter(review => 
          review.body?.toLowerCase().includes('fun') ||
          review.body?.toLowerCase().includes('party') ||
          review.body?.toLowerCase().includes('social') ||
          review.body?.toLowerCase().includes('lively')
        ).length,
      };
    });

    return {
      topRated: [...dormStats]
        .filter(dorm => dorm.averageRating > 0)
        .sort((a, b) => b.averageRating - a.averageRating)
        .slice(0, 5),
      
      mostFun: [...dormStats]
        .filter(dorm => dorm.funKeywords > 0)
        .sort((a, b) => b.funKeywords - a.funKeywords)
        .slice(0, 5),
      
      mostReviewed: [...dormStats]
        .filter(dorm => dorm.reviewCount > 0)
        .sort((a, b) => b.reviewCount - a.reviewCount)
        .slice(0, 5),
    };
  }, [dorms, allReviews]);

  if (dormsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  const LeaderboardCard = ({ 
    title, 
    icon: Icon, 
    dorms, 
    getValue, 
    getLabel 
  }: {
    title: string;
    icon: any;
    dorms: Dorm[];
    getValue: (dorm: any) => number;
    getLabel: (dorm: any) => string;
  }) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon className="h-5 w-5" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {dorms.map((dorm, index) => (
            <div key={dorm.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
                  {index + 1}
                </div>
                <div>
                  <h4 className="font-semibold">{dorm.name}</h4>
                  <p className="text-sm text-muted-foreground">{dorm.location}</p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant="secondary">{getLabel(dorm)}</Badge>
                <p className="text-sm text-muted-foreground mt-1">
                  {getValue(dorm).toFixed(1)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2">Dorm Leaderboard</h1>
            <p className="text-lg opacity-90">
              See which dorms are rated highest by students
            </p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="top-rated" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="top-rated">Top Rated</TabsTrigger>
                <TabsTrigger value="most-fun">Most Fun</TabsTrigger>
                <TabsTrigger value="most-reviewed">Most Reviewed</TabsTrigger>
              </TabsList>

              <TabsContent value="top-rated">
                <LeaderboardCard
                  title="Top Rated Dorms"
                  icon={Trophy}
                  dorms={leaderboards.topRated}
                  getValue={(dorm) => dorm.averageRating}
                  getLabel={(dorm) => `${dorm.averageRating.toFixed(1)} stars`}
                />
              </TabsContent>

              <TabsContent value="most-fun">
                <LeaderboardCard
                  title="Most Fun Dorms"
                  icon={Heart}
                  dorms={leaderboards.mostFun}
                  getValue={(dorm) => dorm.funKeywords}
                  getLabel={(dorm) => `${dorm.funKeywords} fun mentions`}
                />
              </TabsContent>

              <TabsContent value="most-reviewed">
                <LeaderboardCard
                  title="Most Reviewed Dorms"
                  icon={TrendingUp}
                  dorms={leaderboards.mostReviewed}
                  getValue={(dorm) => dorm.reviewCount}
                  getLabel={(dorm) => `${dorm.reviewCount} reviews`}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
