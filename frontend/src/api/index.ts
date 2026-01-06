// Frontend-only data service (no backend required)
import { dataService } from '../services/dataService';

// Re-export all data service functions with the same API
export const getDorms = dataService.getDorms;
export const getDorm = dataService.getDorm;
export const getRooms = dataService.getRooms;
export const getRoom = dataService.getRoom;
export const getReviews = dataService.getReviews;
export const createReview = dataService.createReview;
export const getDormStats = dataService.getDormStats;
export const searchDorms = dataService.searchDorms;
export const searchRooms = dataService.searchRooms;
