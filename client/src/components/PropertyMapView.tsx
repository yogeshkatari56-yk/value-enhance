import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Property } from "@shared/schema";

interface PropertyMapViewProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

const LOCATION_COORDS: Record<string, { lat: number; lng: number }> = {
  "Bangalore": { lat: 12.9716, lng: 77.5946 },
  "Pune": { lat: 18.5204, lng: 73.8567 },
  "Hyderabad": { lat: 17.3850, lng: 78.4867 },
  "Noida": { lat: 28.5355, lng: 77.3910 },
  "Gurgaon": { lat: 28.4089, lng: 77.0235 },
  "Mumbai": { lat: 19.0760, lng: 72.8777 },
  "Delhi": { lat: 28.7041, lng: 77.1025 },
};

export function PropertyMapView({ property, isOpen, onClose }: PropertyMapViewProps) {
  if (!property) return null;

  const getCoordinates = (location: string) => {
    const city = location.split(",")[0]?.trim() || location;
    return LOCATION_COORDS[city] || LOCATION_COORDS["Bangalore"];
  };

  const coords = getCoordinates(property.location);
  const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(property.title)}/@${coords.lat},${coords.lng},15z`;
  const streetViewUrl = `https://www.google.com/maps/@${coords.lat},${coords.lng},3a,75y,0h,90t/data=!3m8!1e1!3m6!1s${coords.lng}${coords.lat}!2e0!3e11!6s//www.google.com/maps/vt?pb=!1m4!1m3!1i17!2i${Math.floor(coords.lng * 256)}!3i${Math.floor(coords.lat * 256)}!2m3!1e0!2sm!3i421000000!3m8!2m3!1f0!2f0!3f0!3m2!1i512!2i512!4f13.1!5m3!1su${property.id}!2zPosition&key=AIzaSyA`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-secondary" />
            {property.title} - Location Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Location Info */}
          <div className="p-4 bg-secondary/5 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">📍 Property Location</p>
            <p className="font-bold text-lg">{property.location}</p>
            <p className="text-sm text-muted-foreground mt-2">
              Coordinates: {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
            </p>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 border rounded-lg text-center">
              <p className="text-xs text-muted-foreground">Price</p>
              <p className="font-bold">{property.price}</p>
            </div>
            <div className="p-3 border rounded-lg text-center">
              <p className="text-xs text-muted-foreground">Type</p>
              <p className="font-bold">{property.type}</p>
            </div>
            <div className="p-3 border rounded-lg text-center">
              <p className="text-xs text-muted-foreground">Rating</p>
              <p className="font-bold">⭐ {property.rating}</p>
            </div>
          </div>

          {/* Map Preview */}
          <div className="relative w-full h-80 bg-muted rounded-lg overflow-hidden border">
            <iframe
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps/embed/v1/search?key=AIzaSyDvnqhv_7sPLmtUlRfwAKMBJI-gEb8XAMU&q=${encodeURIComponent(property.title)},${encodeURIComponent(property.location)}`}
            />
          </div>

          {/* Nearby Amenities Indicator */}
          <div className="space-y-2">
            <p className="font-semibold text-sm">Common Nearby Amenities</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Schools</Badge>
              <Badge variant="secondary">Hospitals</Badge>
              <Badge variant="secondary">Shopping Malls</Badge>
              <Badge variant="secondary">Parks</Badge>
              <Badge variant="secondary">Transit</Badge>
              <Badge variant="secondary">Restaurants</Badge>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button
              className="flex-1 bg-primary hover:bg-primary/90"
              onClick={() => window.open(mapsUrl, "_blank")}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View Full Map
            </Button>
            <Button
              className="flex-1"
              variant="outline"
              onClick={() => {
                const directions = `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`;
                window.open(directions, "_blank");
              }}
            >
              Get Directions
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
