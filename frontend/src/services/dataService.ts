// Data service to replace API calls with dummy data
import type { Dorm, DormWithRooms, Room, Review, DormStats, ReviewFormData, SearchFilters } from '../types';
import { georgetownDorms, georgetownRooms } from '../data/georgetownDorms';

// Use real Georgetown dorm data
const dormData: Dorm[] = georgetownDorms;
const roomData: Room[] = georgetownRooms;


// Sample review data - only a few reviews to simulate a new app
const sampleReviews: Review[] = [
  {
    id: "review-1-1",
    dorm_id: 1,
    room_id: 1,
    rating: 4,
    title: "Great location!",
    body: "Amazing location right in the heart of campus. Easy walk to classes and dining halls.",
    author: "Alex Johnson",
    created_at: "2024-01-15T10:30:00Z"
  },
  {
    id: "review-2-1", 
    dorm_id: 2,
    rating: 5,
    title: "Perfect apartment style",
    body: "Love having my own kitchen and bathroom. Much more privacy than traditional dorms.",
    author: "Sam Chen",
    created_at: "2024-01-20T14:15:00Z"
  },
  {
    id: "review-3-1",
    dorm_id: 3,
    rating: 3,
    title: "Decent but could be better",
    body: "The facilities are okay but the walls are thin. Can hear everything from next door.",
    author: "Jordan Smith",
    created_at: "2024-01-25T09:45:00Z"
  }
];

// Generate dummy data
const dummyData = {
  dorms: dormData,
  rooms: roomData,
  reviews: sampleReviews,
  stats: {
    total_dorms: dormData.length,
    total_rooms: roomData.length,
    total_reviews: sampleReviews.length,
    average_rating: 4.2
  }
};

// Local storage key for user reviews
const USER_REVIEWS_KEY = 'georgetown_dorm_user_reviews';

// Get user reviews from localStorage
function getUserReviews(): Review[] {
  try {
    const stored = localStorage.getItem(USER_REVIEWS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

// Save user reviews to localStorage
function saveUserReviews(reviews: Review[]) {
  try {
    localStorage.setItem(USER_REVIEWS_KEY, JSON.stringify(reviews));
  } catch (error) {
    console.error('Failed to save reviews to localStorage:', error);
  }
}

// Add a new user review
function addUserReview(reviewData: ReviewFormData): Review {
  const userReviews = getUserReviews();
  const newReview: Review = {
    id: `user-review-${Date.now()}`,
    dorm_id: reviewData.dorm_id,
    room_id: reviewData.room_id,
    rating: reviewData.rating,
    title: reviewData.title,
    body: reviewData.body,
    author: reviewData.author || 'Anonymous',
    created_at: new Date().toISOString()
  };
  
  userReviews.push(newReview);
  saveUserReviews(userReviews);
  
  return newReview;
}

// Get all reviews (dummy + user)
function getAllReviews(): Review[] {
  return [...dummyData.reviews, ...getUserReviews()];
}

// Get reviews for a specific dorm
function getReviewsForDorm(dormId: number): Review[] {
  return getAllReviews().filter(review => review.dorm_id === dormId);
}

// Get reviews for a specific room
function getReviewsForRoom(roomId: number): Review[] {
  return getAllReviews().filter(review => review.room_id === roomId);
}

// Calculate updated stats
function calculateStats(): DormStats {
  const allReviews = getAllReviews();
  const totalReviews = allReviews.length;
  const totalDorms = dummyData.dorms.length;
  const totalRooms = dummyData.rooms.length;
  const averageRating = totalReviews > 0 
    ? allReviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews 
    : 0;

  return {
    total_dorms: totalDorms,
    total_rooms: totalRooms,
    total_reviews: totalReviews,
    average_rating: averageRating
  };
}

// Update dorm ratings based on all reviews
function updateDormRatings() {
  const allReviews = getAllReviews();
  
  dummyData.dorms.forEach((dorm: Dorm) => {
    const dormReviews = allReviews.filter(review => review.dorm_id === dorm.id);
    if (dormReviews.length > 0) {
      const totalRating = dormReviews.reduce((sum, review) => sum + review.rating, 0);
      dorm.average_rating = totalRating / dormReviews.length;
      dorm.total_reviews = dormReviews.length;
    } else {
      dorm.average_rating = 0;
      dorm.total_reviews = 0;
    }
  });
}

// API-like functions to replace the original API calls
export const dataService = {
  // Dorm endpoints
  getDorms: async (): Promise<Dorm[]> => {
    updateDormRatings();
    return dummyData.dorms;
  },

  getDorm: async (id: number): Promise<DormWithRooms> => {
    const dorm = dummyData.dorms.find((d: Dorm) => d.id === id);
    if (!dorm) {
      throw new Error(`Dorm with id ${id} not found`);
    }
    const rooms = dummyData.rooms.filter((r: Room) => r.dorm_id === id);
    return { ...dorm, rooms };
  },

  // Room endpoints
  getRooms: async (dormId?: number): Promise<Room[]> => {
    if (dormId) {
      return dummyData.rooms.filter((r: Room) => r.dorm_id === dormId);
    }
    return dummyData.rooms;
  },

  getRoom: async (id: number): Promise<Room> => {
    const room = dummyData.rooms.find((r: Room) => r.id === id);
    if (!room) {
      throw new Error(`Room with id ${id} not found`);
    }
    return room;
  },

  // Review endpoints
  getReviews: async (dormId?: number, roomId?: number): Promise<Review[]> => {
    if (dormId) {
      return getReviewsForDorm(dormId);
    }
    if (roomId) {
      return getReviewsForRoom(roomId);
    }
    return getAllReviews();
  },

  createReview: async (reviewData: ReviewFormData): Promise<Review> => {
    const newReview = addUserReview(reviewData);
    updateDormRatings();
    return newReview;
  },

  // Statistics endpoints
  getDormStats: async (): Promise<DormStats> => {
    return calculateStats();
  },

  // Search functionality
  searchDorms: async (filters: SearchFilters): Promise<Dorm[]> => {
    let results = [...dummyData.dorms];
    
    if (filters.dorm_name) {
      results = results.filter((dorm: Dorm) => 
        dorm.name.toLowerCase().includes(filters.dorm_name!.toLowerCase())
      );
    }
    
    if (filters.ac !== undefined) {
      results = results.filter((dorm: Dorm) => 
        dummyData.rooms.some((room: Room) => room.dorm_id === dorm.id && room.features["Air Conditioning"] === filters.ac)
      );
    }
    
    if (filters.kitchen !== undefined) {
      results = results.filter((dorm: Dorm) => 
        dummyData.rooms.some((room: Room) => room.dorm_id === dorm.id && room.features["Kitchen"] === filters.kitchen)
      );
    }
    
    if (filters.private_bath !== undefined) {
      results = results.filter((dorm: Dorm) => 
        dummyData.rooms.some((room: Room) => room.dorm_id === dorm.id && room.features["Private Bath"] === filters.private_bath)
      );
    }
    
    if (filters.capacity) {
      results = results.filter((dorm: Dorm) => 
        dummyData.rooms.some((room: Room) => room.dorm_id === dorm.id && room.capacity === filters.capacity)
      );
    }
    
    return results;
  },

  searchRooms: async (filters: SearchFilters): Promise<Room[]> => {
    let results = [...dummyData.rooms];
    
    if (filters.ac !== undefined) {
      results = results.filter((room: Room) => room.features["Air Conditioning"] === filters.ac);
    }
    
    if (filters.kitchen !== undefined) {
      results = results.filter((room: Room) => room.features["Kitchen"] === filters.kitchen);
    }
    
    if (filters.private_bath !== undefined) {
      results = results.filter((room: Room) => room.features["Private Bath"] === filters.private_bath);
    }
    
    if (filters.capacity) {
      results = results.filter((room: Room) => room.capacity === filters.capacity);
    }
    
    return results;
  }
};
