// Room image mapping utility
// Maps room IDs or room types to image file paths in public/room-maps

const roomImageMap: Record<string, string> = {
  // Map by room_id (number to string key)
  // Add mappings as images are uploaded
  // Example: "room-1": "/room-maps/copley-101.png",
  
  // Map by room type (normalized)
  // Freedom Hall rooms 308-309 (shared map for both rooms)
  "freedom 308": "/room-maps/Ryan-Freedom308-309.gif",
  "freedom 309": "/room-maps/Ryan-Freedom308-309.gif",
  "room 308": "/room-maps/Ryan-Freedom308-309.gif",
  "room 309": "/room-maps/Ryan-Freedom308-309.gif",
  
  // You can add more mappings here as images are uploaded
  // Format: "dormname roomnumber": "/room-maps/filename.png"
};

/**
 * Get the room map image URL for a given room
 * @param roomId - The room ID
 * @param roomType - The room type (e.g., "Room 101", "Apartment 1A")
 * @param dormName - The dorm name (optional, for better matching)
 * @returns The image URL or undefined if no match found
 */
export function getRoomMapImage(
  roomId: number,
  roomType: string,
  dormName?: string
): string | undefined {
  // First try to match by room ID
  const roomIdKey = `room-${roomId}`;
  if (roomImageMap[roomIdKey]) {
    return roomImageMap[roomIdKey];
  }

  // Try to match by normalized room type
  const normalizedRoomType = roomType.toLowerCase().trim();
  if (roomImageMap[normalizedRoomType]) {
    return roomImageMap[normalizedRoomType];
  }

  // Try matching with dorm name prefix (e.g., "freedom room 308")
  if (dormName) {
    const normalizedDorm = dormName.toLowerCase().replace(/\s+/g, "");
    const dormRoomKey = `${normalizedDorm} ${normalizedRoomType}`;
    if (roomImageMap[dormRoomKey]) {
      return roomImageMap[dormRoomKey];
    }
  }

  // Extract room number from room type (e.g., "Room 308" -> "308")
  const roomNumberMatch = normalizedRoomType.match(/\d+/);
  if (roomNumberMatch && dormName) {
    const normalizedDorm = dormName.toLowerCase().replace(/\s+/g, "");
    const roomNumber = roomNumberMatch[0];
    const partialMatch = `${normalizedDorm} ${roomNumber}`;
    if (roomImageMap[partialMatch]) {
      return roomImageMap[partialMatch];
    }
  }

  return undefined;
}

/**
 * Check if a room has a map image available
 */
export function hasRoomMap(roomId: number, roomType: string, dormName?: string): boolean {
  return getRoomMapImage(roomId, roomType, dormName) !== undefined;
}

