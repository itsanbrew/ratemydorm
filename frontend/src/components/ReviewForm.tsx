import { useState } from "react";
import type { ReviewFormData } from "../types";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Star, Send } from "lucide-react";

interface ReviewFormProps {
  dormId?: number;
  roomId?: number;
  onSubmit: (reviewData: ReviewFormData) => void;
  isLoading?: boolean;
}

export function ReviewForm({ dormId, roomId, onSubmit, isLoading = false }: ReviewFormProps) {
  const [formData, setFormData] = useState<ReviewFormData>({
    dorm_id: dormId,
    room_id: roomId,
    rating: 0,
    title: "",
    body: "",
    author: "",
  });

  const [hoveredStar, setHoveredStar] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.rating === 0) {
      alert("Please select a rating");
      return;
    }
    if (!formData.author.trim()) {
      alert("Please enter your name");
      return;
    }
    onSubmit(formData);
  };

  const handleStarClick = (rating: number) => {
    setFormData(prev => ({ ...prev, rating }));
  };

  const handleStarHover = (rating: number) => {
    setHoveredStar(rating);
  };

  const handleStarLeave = () => {
    setHoveredStar(0);
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-8 w-8 cursor-pointer transition-colors ${
          i < (hoveredStar || formData.rating)
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300 hover:text-yellow-200"
        }`}
        onClick={() => handleStarClick(i + 1)}
        onMouseEnter={() => handleStarHover(i + 1)}
        onMouseLeave={handleStarLeave}
      />
    ));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="h-5 w-5" />
          Write a Review
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Rating *
            </label>
            <div className="flex items-center gap-1">
              {renderStars()}
              <span className="ml-2 text-sm text-muted-foreground">
                {formData.rating > 0 && `${formData.rating} star${formData.rating !== 1 ? 's' : ''}`}
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="author" className="block text-sm font-medium mb-2">
              Your Name *
            </label>
            <Input
              id="author"
              type="text"
              placeholder="Enter your name"
              value={formData.author}
              onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
              required
            />
          </div>

          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              Review Title (Optional)
            </label>
            <Input
              id="title"
              type="text"
              placeholder="Give your review a title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            />
          </div>

          <div>
            <label htmlFor="body" className="block text-sm font-medium mb-2">
              Your Review (Optional)
            </label>
            <Textarea
              id="body"
              placeholder="Share your experience..."
              rows={4}
              value={formData.body}
              onChange={(e) => setFormData(prev => ({ ...prev, body: e.target.value }))}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isLoading || formData.rating === 0 || !formData.author.trim()}
          >
            {isLoading ? (
              "Submitting..."
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Submit Review
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
