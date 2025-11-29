import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { MapPin, BedDouble, Bath, Square, ArrowRight, Star, Heart, Phone, Calendar, Scale, Grid, List, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { getProperties } from "@/lib/api";
import { PropertyDetailModal } from "@/components/PropertyDetailModal";
import { PropertyContactModal } from "@/components/PropertyContactModal";
import { PropertyVisitModal } from "@/components/PropertyVisitModal";
import { PropertyCompareModal } from "@/components/PropertyCompareModal";
import { LocationSearchModal } from "@/components/LocationSearchModal";
import { PropertyMapView } from "@/components/PropertyMapView";
import type { Property } from "@shared/schema";

import apartmentImg from "@assets/generated_images/modern_high-rise_indian_apartment_interior.png";
import housingSocietyImg from "@assets/generated_images/middle_class_indian_housing_society_apartment_complex.png";
import villaImg from "@assets/generated_images/modern_gated_community_villa_in_bangalore.png";

const IMAGE_MAP: Record<string, string> = {
  "/assets/generated_images/middle_class_indian_housing_society_apartment_complex.png": housingSocietyImg,
  "/assets/generated_images/modern_gated_community_villa_in_bangalore.png": villaImg,
  "/assets/generated_images/modern_high-rise_indian_apartment_interior.png": apartmentImg,
};

const PRICE_RANGES = [
  { value: "0-50", label: "Under ₹50L" },
  { value: "50-75", label: "₹50L - ₹75L" },
  { value: "75-100", label: "₹75L - ₹1Cr" },
  { value: "100-200", label: "₹1Cr - ₹2Cr" },
];

const BED_OPTIONS = [
  { value: "1", label: "1 BHK" },
  { value: "2", label: "2 BHK" },
  { value: "3", label: "3 BHK" },
  { value: "4", label: "4+ BHK" },
];

const PROPERTY_TYPES = [
  { value: "Apartment", label: "Apartment" },
  { value: "Independent House", label: "Independent House" },
  { value: "Row House", label: "Row House" },
];

const RECOMMENDATIONS: Record<string, string> = {
  "Affordable Family Apartment": "Best for First Homebuyers",
  "Spacious 3BHK Flat": "Best for Growing Families",
  "Gated Community Row House": "Best for Security & Amenities",
  "Modern Suburban Home": "Best for Future Growth",
  "Resale Apartment": "Best for Location",
  "Budget Friendly Flat": "Best Value for Money",
};

export default function Properties() {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState("0-200");
  const [beds, setBeds] = useState("0");
  const [propertyType, setPropertyType] = useState("all");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [activeModal, setActiveModal] = useState<"details" | "contact" | "visit" | "compare" | null>(null);
  const [showLocationSearch, setShowLocationSearch] = useState(false);
  const [showMapView, setShowMapView] = useState(false);
  
  const { data: properties = [], isLoading } = useQuery({
    queryKey: ["properties"],
    queryFn: getProperties,
  });
  
  const filteredProperties = properties.filter(p => {
    const matchesSearch = p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.title.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBeds = beds === "0" || (beds === "4" ? p.beds >= 4 : p.beds === parseInt(beds));
    
    const matchesType = propertyType === "all" || p.type === propertyType;

    return matchesSearch && matchesBeds && matchesType;
  });

  const toggleFavorite = (id: number) => {
    setFavorites(fav => fav.includes(id) ? fav.filter(f => f !== id) : [...fav, id]);
  };

  const MortgageCalculator = () => (
    <Card className="bg-gradient-to-br from-secondary/5 to-secondary/10 border-secondary/20">
      <CardHeader>
        <CardTitle className="text-lg">Quick Mortgage Estimate</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div>
          <p className="text-muted-foreground">For ₹65 Lakhs Property:</p>
          <p className="font-bold text-lg">EMI: ₹43,000/month*</p>
          <p className="text-xs text-muted-foreground">@9% for 20 years with ₹13L down payment</p>
        </div>
        <Button variant="outline" size="sm" className="w-full">
          Calculate Your EMI
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary mb-4">
            Affordable Homes for Families
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Find budget-friendly, high-quality homes in growing neighborhoods. Browse {properties.length}+ verified listings.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Search by location or property name..." 
                className="pl-10 h-12 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button 
              variant="outline"
              onClick={() => setShowLocationSearch(true)}
              className="h-12"
            >
              <MapPin className="h-4 w-4 mr-2" /> Search by Location
            </Button>
          </div>

          {/* Filter Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Select value={beds} onValueChange={setBeds}>
              <SelectTrigger>
                <SelectValue placeholder="Bedrooms" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">All BHK</SelectItem>
                {BED_OPTIONS.map(opt => (
                  <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger>
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {PROPERTY_TYPES.map(opt => (
                  <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex gap-2 col-span-2 md:col-span-2">
              <Button 
                variant={viewMode === "grid" ? "default" : "outline"} 
                size="sm"
                onClick={() => setViewMode("grid")}
                className="flex-1"
              >
                <Grid className="h-4 w-4 mr-2" /> Grid
              </Button>
              <Button 
                variant={viewMode === "list" ? "default" : "outline"} 
                size="sm"
                onClick={() => setViewMode("list")}
                className="flex-1"
              >
                <List className="h-4 w-4 mr-2" /> List
              </Button>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            Showing {filteredProperties.length} properties {favorites.length > 0 && `• ${favorites.length} saved`}
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className={viewMode === "grid" ? "lg:col-span-3 grid md:grid-cols-2 gap-6" : "lg:col-span-3 space-y-4"}>
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className={`overflow-hidden hover:shadow-xl transition-all duration-300 group h-full flex flex-col ${viewMode === "list" ? "flex-row" : ""}`}>
                    {/* Image */}
                    <div className={viewMode === "list" ? "w-48 flex-shrink-0 relative h-auto" : "relative h-64 overflow-hidden"}>
                      <img 
                        src={IMAGE_MAP[property.imageUrl || ""] || housingSocietyImg} 
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge className="bg-white/90 text-primary hover:bg-white backdrop-blur-sm font-bold">
                          {property.tag}
                        </Badge>
                      </div>
                      <button 
                        onClick={() => toggleFavorite(property.id)}
                        className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-white transition-all"
                      >
                        <Heart className={`h-4 w-4 ${favorites.includes(property.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
                      </button>
                      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-3">
                        <p className="text-white font-bold text-lg">{property.price}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-col flex-1">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <h3 className="text-lg font-bold text-primary line-clamp-1">{property.title}</h3>
                            <div className="flex items-center text-muted-foreground text-sm mt-1">
                              <MapPin className="w-3 h-3 mr-1" />
                              {property.location}
                            </div>
                            {RECOMMENDATIONS[property.title] && (
                              <Badge variant="secondary" className="mt-2 text-xs">
                                ⭐ {RECOMMENDATIONS[property.title]}
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center bg-secondary/10 px-2 py-1 rounded text-xs font-bold text-secondary-foreground flex-shrink-0">
                            <Star className="w-3 h-3 mr-1 fill-current" />
                            {property.rating}
                          </div>
                        </div>
                      </CardHeader>
                      
                      {/* Property Details */}
                      <CardContent className="pb-4">
                        <div className={`flex ${viewMode === "list" ? "gap-6" : "justify-between"} text-sm text-muted-foreground py-3 border-y border-border/50`}>
                          <div className="flex flex-col items-center">
                            <BedDouble className="w-5 h-5 mb-1 text-primary/70" />
                            <span className="text-xs">{property.beds} Beds</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <Bath className="w-5 h-5 mb-1 text-primary/70" />
                            <span className="text-xs">{property.baths} Baths</span>
                          </div>
                          <div className="flex flex-col items-center">
                            <Square className="w-5 h-5 mb-1 text-primary/70" />
                            <span className="text-xs">{property.sqft} sqft</span>
                          </div>
                        </div>
                      </CardContent>
                      
                      {/* Action Buttons */}
                      <CardFooter className="mt-auto gap-2 pt-0 flex-wrap">
                        <Button 
                          size="sm" 
                          className="flex-1 bg-primary hover:bg-primary/90"
                          onClick={() => {
                            setSelectedProperty(property);
                            setActiveModal("details");
                          }}
                        >
                          <ArrowRight className="h-4 w-4 mr-2" /> Details
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="flex-1"
                          onClick={() => {
                            setSelectedProperty(property);
                            setActiveModal("contact");
                          }}
                        >
                          <Phone className="h-4 w-4 mr-1" /> Contact
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="flex-1"
                          onClick={() => {
                            setSelectedProperty(property);
                            setActiveModal("visit");
                          }}
                        >
                          <Calendar className="h-4 w-4 mr-1" /> Visit
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="flex-1"
                          onClick={() => {
                            setSelectedProperty(property);
                            setActiveModal("compare");
                          }}
                        >
                          <Scale className="h-4 w-4 mr-1" /> Compare
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="flex-1"
                          onClick={() => {
                            setSelectedProperty(property);
                            setShowMapView(true);
                          }}
                        >
                          <Map className="h-4 w-4 mr-1" /> Map
                        </Button>
                      </CardFooter>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Mortgage Calculator */}
              <MortgageCalculator />

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Market Insights</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Avg. Price</p>
                    <p className="font-bold text-lg">₹87L</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Price Trend</p>
                    <p className="font-bold text-green-600">↑ 8% YoY</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Demand</p>
                    <p className="font-bold">High in NCR & Bangalore</p>
                  </div>
                </CardContent>
              </Card>

              {/* Filters Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Your Filters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  {beds !== "0" && <Badge variant="secondary">{beds} BHK</Badge>}
                  {propertyType !== "all" && <Badge variant="secondary">{propertyType}</Badge>}
                  {searchTerm && <Badge variant="secondary">📍 {searchTerm}</Badge>}
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => {
                      setSearchTerm("");
                      setBeds("0");
                      setPropertyType("all");
                    }}
                    className="w-full mt-2"
                  >
                    Reset Filters
                  </Button>
                </CardContent>
              </Card>

              {/* Featured Tip */}
              <Card className="border-secondary/50 bg-secondary/5">
                <CardHeader>
                  <CardTitle className="text-sm">💡 Pro Tip</CardTitle>
                </CardHeader>
                <CardContent className="text-xs text-muted-foreground">
                  Lock in pre-approved home loans at 8.5% EMI for faster approval
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {!isLoading && filteredProperties.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-medium text-muted-foreground">No properties found matching your search.</h3>
            <Button 
              variant="link" 
              onClick={() => {
                setSearchTerm("");
                setBeds("0");
                setPropertyType("all");
              }}
              className="mt-2 text-primary"
            >
              Clear filters and try again
            </Button>
          </div>
        )}

        {/* Modals */}
        <PropertyDetailModal 
          property={selectedProperty} 
          isOpen={activeModal === "details"} 
          onClose={() => setActiveModal(null)}
        />
        <PropertyContactModal 
          propertyTitle={selectedProperty?.title || ""} 
          isOpen={activeModal === "contact"} 
          onClose={() => setActiveModal(null)}
        />
        <PropertyVisitModal 
          propertyTitle={selectedProperty?.title || ""} 
          isOpen={activeModal === "visit"} 
          onClose={() => setActiveModal(null)}
        />
        <PropertyCompareModal 
          currentProperty={selectedProperty}
          allProperties={properties}
          isOpen={activeModal === "compare"} 
          onClose={() => setActiveModal(null)}
        />
        <LocationSearchModal 
          isOpen={showLocationSearch}
          onClose={() => setShowLocationSearch(false)}
          onSelectLocation={(location) => setSearchTerm(location)}
        />
        <PropertyMapView 
          property={selectedProperty}
          isOpen={showMapView}
          onClose={() => setShowMapView(false)}
        />
      </div>
    </div>
  );
}
