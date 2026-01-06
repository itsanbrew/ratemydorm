import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getDorm, getReviews, createReview } from "../api";
// import { DormCard } from "../components/DormCard";
import { RoomCard } from "../components/RoomCard";
import { ReviewCard } from "../components/ReviewCard";
import { ReviewForm } from "../components/ReviewForm";
import type { ReviewFormData } from "../types";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { MapPin, Building, Star, Users, MessageSquare, Plus } from "lucide-react";
import { useState } from "react";

export function DormPage() {
  const { id } = useParams<{ id: string }>();
  const dormId = parseInt(id!);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const queryClient = useQueryClient();

  const { data: dorm, isLoading: dormLoading } = useQuery({
    queryKey: ["dorm", dormId],
    queryFn: () => getDorm(dormId),
    enabled: !!dormId,
  });

  const { data: reviews = [], isLoading: reviewsLoading } = useQuery({
    queryKey: ["reviews", dormId],
    queryFn: () => getReviews(dormId),
    enabled: !!dormId,
  });

  const createReviewMutation = useMutation({
    mutationFn: createReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews", dormId] });
      setShowReviewForm(false);
    },
  });

  const handleReviewSubmit = (reviewData: ReviewFormData) => {
    createReviewMutation.mutate(reviewData);
  };

  if (dormLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading dorm details...</p>
        </div>
      </div>
    );
  }

  if (!dorm) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Dorm not found</h1>
          <p className="text-muted-foreground">The dorm you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : 0;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold mb-2">{dorm.name}</h1>
                <div className="flex items-center gap-4 text-lg">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-5 w-5" />
                    {dorm.location || "Georgetown University"}
                  </div>
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Building className="h-4 w-4" />
                    {dorm.style || "Residence Hall"}
                  </Badge>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center gap-2 mb-2">
                  {renderStars(averageRating)}
                  <span className="text-2xl font-bold">
                    {averageRating > 0 ? averageRating.toFixed(1) : "No reviews"}
                  </span>
                </div>
                <p className="text-sm opacity-90">
                  {reviews.length} review{reviews.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>

            {dorm.description && (
              <p className="text-lg opacity-90 max-w-2xl">
                {dorm.description}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Tabs defaultValue="rooms" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="rooms">Room Types</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="about">About</TabsTrigger>
              </TabsList>

              <TabsContent value="rooms" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Available Rooms</h2>
                  <Button onClick={() => setShowReviewForm(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Write Review
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {dorm.rooms.map((room) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      dormName={dorm.name}
                      onWriteReview={() => setShowReviewForm(true)}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">
                    Reviews ({reviews.length})
                  </h2>
                  <Button onClick={() => setShowReviewForm(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Write Review
                  </Button>
                </div>

                {showReviewForm && (
                  <ReviewForm
                    dormId={dormId}
                    onSubmit={handleReviewSubmit}
                    isLoading={createReviewMutation.isPending}
                  />
                )}

                <div className="space-y-4">
                  {reviewsLoading ? (
                    <div className="text-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                      <p className="mt-2 text-muted-foreground">Loading reviews...</p>
                    </div>
                  ) : reviews.length > 0 ? (
                    reviews.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))
                  ) : (
                    <Card>
                      <CardContent className="text-center py-8">
                        <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No reviews yet</h3>
                        <p className="text-muted-foreground mb-4">
                          Be the first to share your experience!
                        </p>
                        <Button onClick={() => setShowReviewForm(true)}>
                          Write the First Review
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="about" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>About {dorm.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Location</h4>
                        <p className="text-muted-foreground">
                          {dorm.location || "Georgetown University"}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Style</h4>
                        <p className="text-muted-foreground">
                          {dorm.style || "Residence Hall"}
                        </p>
                      </div>
                    </div>
                    
                    {dorm.description && (
                      <div>
                        <h4 className="font-semibold mb-2">Description</h4>
                        <p className="text-muted-foreground">
                          {dorm.description}
                        </p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                      <div className="text-center">
                        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg mx-auto mb-2">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <h4 className="font-semibold">{dorm.rooms.length}</h4>
                        <p className="text-sm text-muted-foreground">Total Rooms</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg mx-auto mb-2">
                          <Star className="h-5 w-5 text-primary" />
                        </div>
                        <h4 className="font-semibold">
                          {averageRating > 0 ? averageRating.toFixed(1) : "N/A"}
                        </h4>
                        <p className="text-sm text-muted-foreground">Average Rating</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg mx-auto mb-2">
                          <MessageSquare className="h-5 w-5 text-primary" />
                        </div>
                        <h4 className="font-semibold">{reviews.length}</h4>
                        <p className="text-sm text-muted-foreground">Reviews</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
