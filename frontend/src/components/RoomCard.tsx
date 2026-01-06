import { useState } from "react";
import type { Room } from "../types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Users, ExternalLink, CheckCircle, Map } from "lucide-react";
import { getRoomMapImage, hasRoomMap } from "../utils/roomImages";

interface RoomCardProps {
  room: Room;
  onWriteReview?: () => void;
  dormName?: string;
}

export function RoomCard({ room, onWriteReview, dormName }: RoomCardProps) {
  const [isMapDialogOpen, setIsMapDialogOpen] = useState(false);
  const roomMapUrl = getRoomMapImage(room.id, room.room_type, dormName);
  const hasMap = hasRoomMap(room.id, room.room_type, dormName);
  const getFeatureIcons = (features: Record<string, boolean>) => {
    const featureMap: Record<string, string> = {
      "Air Conditioning": "AC",
      "Private Bath": "Private Bath",
      "Kitchen": "Kitchen",
      "Accessible": "Accessible",
      "Elevator": "Elevator",
      "Laundry": "Laundry",
      "Carpet": "Carpet",
      "Hardwood": "Hardwood",
      "Furnished": "Furnished",
      "Internet": "WiFi",
      "Cable": "Cable TV",
      "Study Room": "Study",
      "Lounge": "Lounge",
      "Balcony": "Balcony",
      "Storage": "Storage"
    };

    return Object.entries(features)
      .filter(([_, enabled]) => enabled)
      .slice(0, 6) // Limit to 6 features
      .map(([feature, _]) => (
        <Badge key={feature} variant="outline" className="text-xs">
          {featureMap[feature] || feature}
        </Badge>
      ));
  };

  return (
    <Card className="hover:shadow-md transition-shadow duration-200 flex flex-col h-full overflow-hidden">
      <CardHeader className="flex-shrink-0">
        <div className="flex items-start justify-between gap-2 min-w-0">
          <div className="min-w-0 flex-1">
            <CardTitle className="text-base sm:text-lg truncate">{room.room_type}</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1">
              <Users className="h-4 w-4 flex-shrink-0" />
              {room.capacity} {room.capacity === 1 ? "person" : "people"}
            </CardDescription>
          </div>
          <Badge 
            variant={room.availability ? "default" : "secondary"}
            className="flex items-center gap-1 flex-shrink-0 text-xs"
          >
            <CheckCircle className="h-3 w-3" />
            <span className="hidden sm:inline">{room.availability ? "Available" : "Unavailable"}</span>
            <span className="sm:hidden">{room.availability ? "Yes" : "No"}</span>
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-shrink-0">
        <div className="space-y-3">
          {Object.keys(room.features).length > 0 && (
            <div>
              <h4 className="text-sm font-medium mb-2">Features:</h4>
              <div className="flex flex-wrap gap-1 min-h-[1.5rem]">
                {getFeatureIcons(room.features)}
              </div>
            </div>
          )}
          
          <div className="flex items-center justify-between pt-2 gap-2 flex-wrap">
            <div className="flex gap-2 flex-wrap flex-1 min-w-0">
              {hasMap && roomMapUrl && (
                <Dialog open={isMapDialogOpen} onOpenChange={setIsMapDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="flex items-center gap-1 flex-shrink-0">
                      <Map className="h-3 w-3" />
                      <span className="hidden sm:inline">View Map</span>
                      <span className="sm:hidden">Map</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
                    <DialogHeader>
                      <DialogTitle>{room.room_type} - Room Map</DialogTitle>
                      <DialogDescription>
                        {dormName && `Floor plan for ${room.room_type} in ${dormName}`}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-center items-center mt-4">
                      <img
                        src={roomMapUrl}
                        alt={`Floor plan for ${room.room_type}`}
                        className="max-w-full h-auto rounded-lg shadow-md"
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              )}
              
              {room.floor_plan_url && !hasMap && (
                <Button variant="outline" size="sm" asChild className="flex-shrink-0">
                  <a 
                    href={room.floor_plan_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span className="hidden sm:inline">Floor Plan</span>
                    <span className="sm:hidden">Plan</span>
                  </a>
                </Button>
              )}
            </div>
            
            {onWriteReview && (
              <Button size="sm" onClick={onWriteReview} className="flex-shrink-0">
                <span className="hidden sm:inline">Write Review</span>
                <span className="sm:hidden">Review</span>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
