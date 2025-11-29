import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Bath, Ruler, DollarSign, X } from "lucide-react";
import type { Property } from "@shared/schema";

interface PropertyCompareModalProps {
  currentProperty: Property | null;
  allProperties: Property[];
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyCompareModal({ currentProperty, allProperties, isOpen, onClose }: PropertyCompareModalProps) {
  if (!currentProperty) return null;

  const similarProperties = allProperties
    .filter(p => p.id !== currentProperty.id && p.type === currentProperty.type)
    .slice(0, 2);

  const compareProperties = [currentProperty, ...similarProperties];

  const pricePerSqft = (price: string, sqft: number) => {
    return Math.round(parseInt(price.replace(/[₹,L]/g, '')) * 100000 / sqft);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Compare Similar Properties</DialogTitle>
        </DialogHeader>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="text-left p-3 font-bold">Property</th>
                {compareProperties.map((prop) => (
                  <th key={prop.id} className="p-3 text-center">
                    <div className="text-sm font-semibold line-clamp-2">{prop.title}</div>
                    {prop.id === currentProperty.id && (
                      <Badge className="mt-1">Your Selection</Badge>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-muted/50">
                <td className="p-3 font-semibold text-sm">Price</td>
                {compareProperties.map((prop) => (
                  <td key={prop.id} className="p-3 text-center font-bold text-primary">
                    {prop.price}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="p-3 font-semibold text-sm">Price/Sqft</td>
                {compareProperties.map((prop) => (
                  <td key={prop.id} className="p-3 text-center">
                    ₹{pricePerSqft(prop.price, prop.sqft).toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="p-3 font-semibold text-sm flex items-center gap-2">
                  <Building2 className="h-4 w-4" /> Bedrooms
                </td>
                {compareProperties.map((prop) => (
                  <td key={prop.id} className="p-3 text-center">{prop.beds}</td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="p-3 font-semibold text-sm flex items-center gap-2">
                  <Bath className="h-4 w-4" /> Bathrooms
                </td>
                {compareProperties.map((prop) => (
                  <td key={prop.id} className="p-3 text-center">{prop.baths}</td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="p-3 font-semibold text-sm flex items-center gap-2">
                  <Ruler className="h-4 w-4" /> Area (sqft)
                </td>
                {compareProperties.map((prop) => (
                  <td key={prop.id} className="p-3 text-center">{prop.sqft}</td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="p-3 font-semibold text-sm">Type</td>
                {compareProperties.map((prop) => (
                  <td key={prop.id} className="p-3 text-center">{prop.type}</td>
                ))}
              </tr>
              <tr className="border-b hover:bg-muted/50">
                <td className="p-3 font-semibold text-sm">Location</td>
                {compareProperties.map((prop) => (
                  <td key={prop.id} className="p-3 text-center text-sm">{prop.location}</td>
                ))}
              </tr>
              <tr className="hover:bg-muted/50">
                <td className="p-3 font-semibold text-sm">Rating</td>
                {compareProperties.map((prop) => (
                  <td key={prop.id} className="p-3 text-center">
                    <Badge variant="secondary">⭐ {prop.rating}</Badge>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex gap-3 mt-6 pt-4 border-t">
          <Button className="flex-1 bg-primary hover:bg-primary/90">Schedule Visits</Button>
          <Button className="flex-1" variant="outline">Download Comparison</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
