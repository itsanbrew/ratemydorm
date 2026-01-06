import type { Dorm } from "../types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Star, MapPin, Building } from "lucide-react";
import { Link } from "react-router-dom";

interface DormCardProps {
  dorm: Dorm;
  averageRating?: number;
  totalReviews?: number;
}

export function DormCard({ dorm, averageRating = 0, totalReviews = 0 }: DormCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200 flex flex-col h-full overflow-hidden">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-start justify-between gap-2 min-w-0">
          <div className="min-w-0 flex-1">
            <CardTitle className="text-lg sm:text-xl truncate">{dorm.name}</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1 truncate">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">{dorm.location || "Georgetown University"}</span>
            </CardDescription>
          </div>
          <Badge variant="secondary" className="flex items-center gap-1 flex-shrink-0 text-xs">
            <Building className="h-3 w-3" />
            <span className="hidden sm:inline">{dorm.style || "Residence Hall"}</span>
            <span className="sm:hidden">RH</span>
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-shrink-0">
        <div className="space-y-3">
          {dorm.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
              {dorm.description}
            </p>
          )}
          
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <div className="flex items-center flex-shrink-0">
                {renderStars(averageRating)}
              </div>
              <span className="text-sm text-muted-foreground truncate">
                {averageRating > 0 ? averageRating.toFixed(1) : "No reviews"} 
                {totalReviews > 0 && ` (${totalReviews})`}
              </span>
            </div>
            
            <Button asChild size="sm" className="flex-shrink-0">
              <Link to={`/dorms/${dorm.id}`}>
                View Details
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
