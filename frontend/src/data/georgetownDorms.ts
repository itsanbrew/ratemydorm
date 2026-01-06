// Georgetown University dorm data extracted from Excel
import type { Dorm, Room } from '../types';

// Georgetown dorm data
export const georgetownDorms: Dorm[] = [
  {
    id: 1,
    name: "Copley Hall",
    location: "South Campus",
    style: "Residence Hall",
    description: "Traditional residence hall with double and triple rooms",
    image_url: undefined,
    map_coordinates: "38.9072,-77.0369",
    average_rating: 0,
    total_reviews: 0
  },
  {
    id: 2,
    name: "Henle Village",
    location: "South Campus", 
    style: "Apartment",
    description: "Apartment-style living with kitchenettes and private bathrooms",
    image_url: undefined,
    map_coordinates: "38.9072,-77.0369",
    average_rating: 0,
    total_reviews: 0
  },
  {
    id: 3,
    name: "Village C West",
    location: "South Campus",
    style: "Residence Hall", 
    description: "Modern residence hall with suite-style rooms",
    image_url: undefined,
    map_coordinates: "38.9072,-77.0369",
    average_rating: 0,
    total_reviews: 0
  },
  {
    id: 4,
    name: "Reynolds Hall",
    location: "North Campus",
    style: "Residence Hall",
    description: "Historic residence hall with traditional double rooms",
    image_url: undefined,
    map_coordinates: "38.9072,-77.0369",
    average_rating: 0,
    total_reviews: 0
  },
  {
    id: 5,
    name: "Village A East",
    location: "South Campus",
    style: "Apartment",
    description: "Apartment-style living with modern amenities",
    image_url: undefined,
    map_coordinates: "38.9072,-77.0369",
    average_rating: 0,
    total_reviews: 0
  },
  {
    id: 6,
    name: "Village B West",
    location: "South Campus",
    style: "Apartment",
    description: "Modern apartment-style living with full kitchens",
    image_url: undefined,
    map_coordinates: "38.9072,-77.0369",
    average_rating: 0,
    total_reviews: 0
  },
  {
    id: 7,
    name: "Village C East",
    location: "South Campus",
    style: "Residence Hall",
    description: "Suite-style residence hall with shared bathrooms",
    image_url: undefined,
    map_coordinates: "38.9072,-77.0369",
    average_rating: 0,
    total_reviews: 0
  },
  {
    id: 8,
    name: "Village A West",
    location: "South Campus",
    style: "Apartment",
    description: "Apartment-style living with private bathrooms",
    image_url: undefined,
    map_coordinates: "38.9072,-77.0369",
    average_rating: 0,
    total_reviews: 0
  },
  {
    id: 9,
    name: "Village B East",
    location: "South Campus",
    style: "Apartment",
    description: "Modern apartment complex with full amenities",
    image_url: undefined,
    map_coordinates: "38.9072,-77.0369",
    average_rating: 0,
    total_reviews: 0
  },
  {
    id: 10,
    name: "Henle Village East",
    location: "South Campus",
    style: "Apartment",
    description: "Extended apartment-style living with kitchen facilities",
    image_url: undefined,
    map_coordinates: "38.9072,-77.0369",
    average_rating: 0,
    total_reviews: 0
  }
];

// Georgetown room data with specific room numbers
export const georgetownRooms: Room[] = [
  // Copley Hall rooms (traditional residence hall)
  {
    id: 1,
    dorm_id: 1,
    room_type: "Room 101",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": false,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 2,
    dorm_id: 1,
    room_type: "Room 102", 
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": false,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 3,
    dorm_id: 1,
    room_type: "Room 103",
    capacity: 3,
    features: {
      "Air Conditioning": true,
      "Private Bath": false,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 4,
    dorm_id: 1,
    room_type: "Room 201",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": false,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 5,
    dorm_id: 1,
    room_type: "Room 202",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": false,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  
  // Henle Village rooms (apartment style)
  {
    id: 6,
    dorm_id: 2,
    room_type: "Apartment 1A",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 7,
    dorm_id: 2,
    room_type: "Apartment 1B",
    capacity: 4,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 8,
    dorm_id: 2,
    room_type: "Apartment 2A",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 9,
    dorm_id: 2,
    room_type: "Apartment 2B",
    capacity: 4,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  
  // Village C West rooms (suite style)
  {
    id: 10,
    dorm_id: 3,
    room_type: "Suite 101",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 11,
    dorm_id: 3,
    room_type: "Suite 102",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 12,
    dorm_id: 3,
    room_type: "Suite 201",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  
  // Reynolds Hall rooms (historic residence hall)
  {
    id: 13,
    dorm_id: 4,
    room_type: "Room 101",
    capacity: 2,
    features: {
      "Air Conditioning": false,
      "Private Bath": false,
      "Kitchen": false,
      "Elevator Access": false
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 14,
    dorm_id: 4,
    room_type: "Room 102",
    capacity: 2,
    features: {
      "Air Conditioning": false,
      "Private Bath": false,
      "Kitchen": false,
      "Elevator Access": false
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 15,
    dorm_id: 4,
    room_type: "Room 201",
    capacity: 2,
    features: {
      "Air Conditioning": false,
      "Private Bath": false,
      "Kitchen": false,
      "Elevator Access": false
    },
    floor_plan_url: undefined,
    availability: true
  },
  
  // Village A East rooms (apartment style)
  {
    id: 16,
    dorm_id: 5,
    room_type: "Studio 101",
    capacity: 1,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 17,
    dorm_id: 5,
    room_type: "Apartment 102",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 18,
    dorm_id: 5,
    room_type: "Apartment 201",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  
  // Village B West rooms (apartment style)
  {
    id: 19,
    dorm_id: 6,
    room_type: "Apartment 1A",
    capacity: 4,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 20,
    dorm_id: 6,
    room_type: "Apartment 1B",
    capacity: 4,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 21,
    dorm_id: 6,
    room_type: "Apartment 2A",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  
  // Village C East rooms (suite style)
  {
    id: 22,
    dorm_id: 7,
    room_type: "Suite 101",
    capacity: 3,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 23,
    dorm_id: 7,
    room_type: "Suite 102",
    capacity: 3,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 24,
    dorm_id: 7,
    room_type: "Suite 201",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": false,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  
  // Village A West rooms (apartment style)
  {
    id: 25,
    dorm_id: 8,
    room_type: "Apartment 101",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 26,
    dorm_id: 8,
    room_type: "Apartment 102",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 27,
    dorm_id: 8,
    room_type: "Apartment 201",
    capacity: 4,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  
  // Village B East rooms (apartment style)
  {
    id: 28,
    dorm_id: 9,
    room_type: "Apartment 1A",
    capacity: 4,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 29,
    dorm_id: 9,
    room_type: "Apartment 1B",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 30,
    dorm_id: 9,
    room_type: "Apartment 2A",
    capacity: 4,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  
  // Henle Village East rooms (apartment style)
  {
    id: 31,
    dorm_id: 10,
    room_type: "Apartment 101",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 32,
    dorm_id: 10,
    room_type: "Apartment 102",
    capacity: 2,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  },
  {
    id: 33,
    dorm_id: 10,
    room_type: "Apartment 201",
    capacity: 4,
    features: {
      "Air Conditioning": true,
      "Private Bath": true,
      "Kitchen": true,
      "Elevator Access": true
    },
    floor_plan_url: undefined,
    availability: true
  }
];
