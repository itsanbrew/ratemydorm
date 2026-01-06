import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDorms, getRooms } from "../api";
import { DormCard } from "../components/DormCard";
import { RoomCard } from "../components/RoomCard";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Checkbox } from "../components/ui/checkbox";
import { Search, Filter, X } from "lucide-react";
import type { SearchFilters } from "../types";

export function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<SearchFilters>({});
  const [searchType, setSearchType] = useState<"dorms" | "rooms">("dorms");

  const { data: dorms = [] } = useQuery({
    queryKey: ["dorms"],
    queryFn: getDorms,
  });

  const { data: rooms = [] } = useQuery({
    queryKey: ["rooms"],
    queryFn: () => getRooms(),
  });

  const filteredResults = useMemo(() => {
    if (searchType === "dorms") {
      let filtered = dorms;

      // Apply search term
      if (searchTerm) {
        filtered = filtered.filter(dorm =>
          dorm.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          dorm.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          dorm.style?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      // Apply filters
      if (filters.style) {
        filtered = filtered.filter(dorm => dorm.style === filters.style);
      }
      if (filters.location) {
        filtered = filtered.filter(dorm => dorm.location === filters.location);
      }

      return filtered;
    } else {
      let filtered = rooms;

      // Apply search term
      if (searchTerm) {
        filtered = filtered.filter(room =>
          room.room_type.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      // Apply filters
      if (filters.ac) {
        filtered = filtered.filter(room => room.features["Air Conditioning"]);
      }
      if (filters.kitchen) {
        filtered = filtered.filter(room => room.features["Kitchen"]);
      }
      if (filters.private_bath) {
        filtered = filtered.filter(room => room.features["Private Bath"]);
      }
      if (filters.capacity) {
        filtered = filtered.filter(room => room.capacity === filters.capacity);
      }

      return filtered;
    }
  }, [dorms, rooms, searchTerm, filters, searchType]);

  const clearFilters = () => {
    setFilters({});
    setSearchTerm("");
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== undefined && value !== false) || searchTerm;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2">Search & Filter</h1>
            <p className="text-lg opacity-90">
              Find the perfect dorm or room for you
            </p>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Filter className="h-5 w-5" />
                      Filters
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Search Type */}
                    <div>
                      <h4 className="font-semibold mb-3">Search Type</h4>
                      <div className="space-y-2">
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="searchType"
                            checked={searchType === "dorms"}
                            onChange={() => setSearchType("dorms")}
                            className="text-primary"
                          />
                          <span>Dorms</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="searchType"
                            checked={searchType === "rooms"}
                            onChange={() => setSearchType("rooms")}
                            className="text-primary"
                          />
                          <span>Rooms</span>
                        </label>
                      </div>
                    </div>

                    {/* Search Term */}
                    <div>
                      <h4 className="font-semibold mb-3">Search</h4>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder={`Search ${searchType}...`}
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>

                    {/* Dorm Filters */}
                    {searchType === "dorms" && (
                      <>
                        <div>
                          <h4 className="font-semibold mb-3">Style</h4>
                          <div className="space-y-2">
                            {["Residence Hall", "Apartment", "Townhouse", "Hotel"].map((style) => (
                              <label key={style} className="flex items-center space-x-2">
                                <Checkbox
                                  checked={filters.style === style}
                                  onCheckedChange={(checked) =>
                                    setFilters(prev => ({
                                      ...prev,
                                      style: checked ? style : undefined
                                    }))
                                  }
                                />
                                <span className="text-sm">{style}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-3">Location</h4>
                          <div className="space-y-2">
                            {["North Campus", "South Campus", "East Campus", "West Campus", "Village"].map((location) => (
                              <label key={location} className="flex items-center space-x-2">
                                <Checkbox
                                  checked={filters.location === location}
                                  onCheckedChange={(checked) =>
                                    setFilters(prev => ({
                                      ...prev,
                                      location: checked ? location : undefined
                                    }))
                                  }
                                />
                                <span className="text-sm">{location}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    {/* Room Filters */}
                    {searchType === "rooms" && (
                      <>
                        <div>
                          <h4 className="font-semibold mb-3">Features</h4>
                          <div className="space-y-2">
                            <label className="flex items-center space-x-2">
                              <Checkbox
                                checked={filters.ac || false}
                                onCheckedChange={(checked) =>
                                  setFilters(prev => ({
                                    ...prev,
                                    ac: checked as boolean
                                  }))
                                }
                              />
                              <span className="text-sm">Air Conditioning</span>
                            </label>
                            <label className="flex items-center space-x-2">
                              <Checkbox
                                checked={filters.kitchen || false}
                                onCheckedChange={(checked) =>
                                  setFilters(prev => ({
                                    ...prev,
                                    kitchen: checked as boolean
                                  }))
                                }
                              />
                              <span className="text-sm">Kitchen</span>
                            </label>
                            <label className="flex items-center space-x-2">
                              <Checkbox
                                checked={filters.private_bath || false}
                                onCheckedChange={(checked) =>
                                  setFilters(prev => ({
                                    ...prev,
                                    private_bath: checked as boolean
                                  }))
                                }
                              />
                              <span className="text-sm">Private Bath</span>
                            </label>
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-3">Capacity</h4>
                          <div className="space-y-2">
                            {[1, 2, 3, 4].map((capacity) => (
                              <label key={capacity} className="flex items-center space-x-2">
                                <Checkbox
                                  checked={filters.capacity === capacity}
                                  onCheckedChange={(checked) =>
                                    setFilters(prev => ({
                                      ...prev,
                                      capacity: checked ? capacity : undefined
                                    }))
                                  }
                                />
                                <span className="text-sm">{capacity} {capacity === 1 ? 'person' : 'people'}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    {hasActiveFilters && (
                      <Button
                        variant="outline"
                        onClick={clearFilters}
                        className="w-full"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Clear Filters
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Results */}
              <div className="lg:col-span-3">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">
                    {searchType === "dorms" ? "Dorms" : "Rooms"} 
                    ({filteredResults.length})
                  </h2>
                  {hasActiveFilters && (
                    <div className="flex flex-wrap gap-2">
                      {searchTerm && (
                        <Badge variant="secondary">
                          Search: "{searchTerm}"
                        </Badge>
                      )}
                      {filters.style && (
                        <Badge variant="secondary">Style: {filters.style}</Badge>
                      )}
                      {filters.location && (
                        <Badge variant="secondary">Location: {filters.location}</Badge>
                      )}
                      {filters.ac && (
                        <Badge variant="secondary">AC</Badge>
                      )}
                      {filters.kitchen && (
                        <Badge variant="secondary">Kitchen</Badge>
                      )}
                      {filters.private_bath && (
                        <Badge variant="secondary">Private Bath</Badge>
                      )}
                      {filters.capacity && (
                        <Badge variant="secondary">{filters.capacity} people</Badge>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {filteredResults.length > 0 ? (
                    filteredResults.map((item) => {
                      if (searchType === "dorms") {
                        return <DormCard key={item.id} dorm={item as any} />;
                      } else {
                        const room = item as any;
                        const dorm = dorms.find(d => d.id === room.dorm_id);
                        return (
                          <RoomCard
                            key={room.id}
                            room={room}
                            dormName={dorm?.name}
                          />
                        );
                      }
                    })
                  ) : (
                    <div className="col-span-full">
                      <Card>
                        <CardContent className="text-center py-12">
                          <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                          <h3 className="text-lg font-semibold mb-2">No results found</h3>
                          <p className="text-muted-foreground mb-4">
                            Try adjusting your search or filters
                          </p>
                          <Button onClick={clearFilters}>
                            Clear All Filters
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
