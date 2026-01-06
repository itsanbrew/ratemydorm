export interface Dorm {
  id: number;
  name: string;
  location?: string;
  style?: string;
  description?: string;
  image_url?: string;
  map_coordinates?: string;
  average_rating?: number;
  total_reviews?: number;
}

export interface DormWithRooms extends Dorm {
  rooms: Room[];
}

export interface Room {
  id: number;
  dorm_id: number;
  room_type: string;
  capacity: number;
  features: Record<string, boolean>;
  floor_plan_url?: string;
  availability: boolean;
}

export interface RoomWithDorm extends Room {
  dorm: Dorm;
}

export interface Review {
  id: string;
  dorm_id?: number;
  room_id?: number;
  rating: number;
  title?: string;
  body?: string;
  author: string;
  created_at: string;
}

export interface ReviewWithRelations extends Review {
  dorm?: Dorm;
  room?: Room;
}

export interface DormStats {
  total_dorms: number;
  total_rooms: number;
  total_reviews: number;
  average_rating?: number;
}

export interface DormSpecificStats {
  dorm_name: string;
  total_rooms: number;
  total_reviews: number;
  average_rating: number;
}

export interface ReviewFormData {
  dorm_id?: number;
  room_id?: number;
  rating: number;
  title?: string;
  body?: string;
  author: string;
}

export interface SearchFilters {
  ac?: boolean;
  kitchen?: boolean;
  private_bath?: boolean;
  capacity?: number;
  style?: string;
  location?: string;
  dorm_name?: string;
}


