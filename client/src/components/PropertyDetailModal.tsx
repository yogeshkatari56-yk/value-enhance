import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building2, DollarSign, Ruler, Home, Zap, Wifi, Users, X } from "lucide-react";
import type { Property } from "@shared/schema";

interface PropertyDetailModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

const AMENITIES = {
  "Apartment": ["24/7 Security", "Parking", "Water Supply", "Community Hall"],
  "Independent House": ["Private Garden", "Terrace", "Parking", "Water Tank"],
  "Row House": ["Parking", "Private Space", "Security Gate", "Common Garden"],
};

const ADDITIONAL_FEATURES = [
  { icon: Zap, label: "Power Backup", value: "24/7" },
  { icon: Wifi, label: "Internet", value: "Available" },
  { icon: Users, label: "Community", value: "Active" },
  { icon: Home, label: "Maintenance", value: "₹500-800/sqft" },
];

export function PropertyDetailModal({ property, isOpen, onClose }: PropertyDetailModalProps) {
  if (!property) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{property.title}</DialogTitle>
          <DialogDescription className="flex items-center gap-2 mt-2">
            <MapPin className="h-4 w-4" /> {property.location}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Price & Key Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-primary/5 rounded-lg">
              <p className="text-sm text-muted-foreground">Price</p>
              <p className="text-2xl font-bold text-primary">{property.price}</p>
            </div>
            <div className="p-4 bg-secondary/5 rounded-lg">
              <p className="text-sm text-muted-foreground">Type</p>
              <p className="text-lg font-bold">{property.type}</p>
            </div>
          </div>

          {/* Property Specs */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <Building2 className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-sm text-muted-foreground">Bedrooms</p>
              <p className="font-bold text-lg">{property.beds}</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Home className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-sm text-muted-foreground">Bathrooms</p>
              <p className="font-bold text-lg">{property.baths}</p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <Ruler className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="text-sm text-muted-foreground">Area (sqft)</p>
              <p className="font-bold text-lg">{property.sqft}</p>
            </div>
          </div>

          {/* Price Per Sqft */}
          <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Price Per Sqft</p>
                <p className="font-bold text-lg">₹{Math.round(parseInt(property.price.replace(/[₹,L]/g, '')) * 100000 / property.sqft).toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-primary opacity-20" />
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h3 className="font-bold mb-3">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {AMENITIES[property.type as keyof typeof AMENITIES]?.map((amenity) => (
                <Badge key={amenity} variant="secondary">{amenity}</Badge>
              ))}
            </div>
          </div>

          {/* Additional Features */}
          <div>
            <h3 className="font-bold mb-3">Additional Features</h3>
            <div className="grid grid-cols-2 gap-3">
              {ADDITIONAL_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.label} className="flex items-start gap-2 p-3 bg-muted/50 rounded">
                    <Icon className="h-4 w-4 mt-1 text-secondary" />
                    <div>
                      <p className="text-xs text-muted-foreground">{feature.label}</p>
                      <p className="font-semibold text-sm">{feature.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Property Description */}
          <div>
            <h3 className="font-bold mb-2">About This Property</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This {property.type.toLowerCase()} is located in {property.location}, a growing residential area perfect for middle-class families. With {property.beds} bedrooms and {property.baths} bathrooms, it offers comfortable living space of {property.sqft} sqft. The property is rated {property.rating}★ and tagged as "{property.tag}".
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t">
            <Button className="flex-1 bg-primary hover:bg-primary/90">Schedule Site Visit</Button>
            <Button className="flex-1" variant="outline">Download Brochure</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
