import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MapPin, Search, Loader } from "lucide-react";
import { useState } from "react";

const POPULAR_LOCATIONS = [
  { name: "Bangalore", coords: "12.9716,77.5946", properties: 12 },
  { name: "Pune", coords: "18.5204,73.8567", properties: 18 },
  { name: "Hyderabad", coords: "17.3850,78.4867", properties: 14 },
  { name: "Noida", coords: "28.5355,77.3910", properties: 16 },
  { name: "Gurgaon", coords: "28.4089,77.0235", properties: 20 },
  { name: "Mumbai", coords: "19.0760,72.8777", properties: 22 },
  { name: "Delhi", coords: "28.7041,77.1025", properties: 19 },
  { name: "Ahmedabad", coords: "23.0225,72.5714", properties: 11 },
  { name: "Chennai", coords: "13.0827,80.2707", properties: 13 },
  { name: "Jaipur", coords: "26.9124,75.7873", properties: 10 },
];

interface LocationSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLocation: (location: string) => void;
}

export function LocationSearchModal({ isOpen, onClose, onSelectLocation }: LocationSearchModalProps) {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredLocations = POPULAR_LOCATIONS.filter(loc =>
    loc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectLocation = (location: string) => {
    onSelectLocation(location);
    setSearchTerm("");
    onClose();
  };

  const openGoogleMaps = (location: string) => {
    const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(location)}`;
    window.open(mapsUrl, "_blank");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-secondary" />
            Find Homes by Location
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search city or area..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              autoFocus
            />
          </div>

          {/* Locations List */}
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredLocations.length > 0 ? (
              filteredLocations.map((location) => (
                <div
                  key={location.name}
                  className="p-3 border rounded-lg hover:bg-secondary/5 transition cursor-pointer group"
                  onClick={() => handleSelectLocation(location.name)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="font-semibold flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-secondary" />
                        {location.name}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {location.properties} properties available
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        openGoogleMaps(location.name);
                      }}
                      className="opacity-0 group-hover:opacity-100 transition"
                    >
                      View Map
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No locations found. Try searching for a different city.
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs text-blue-900">
              ✓ Click on any city to filter properties<br/>
              ✓ Click "View Map" to see location on Google Maps<br/>
              ✓ All properties are in middle-class family neighborhoods
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
