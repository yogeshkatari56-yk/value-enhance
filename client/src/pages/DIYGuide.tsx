import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Package, Wrench, DollarSign, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DIY_GUIDES: Record<string, any> = {
  "kitchen-cabinet-refinishing": {
    title: "Kitchen Cabinet Refinishing",
    description: "Transform your kitchen by refinishing cabinets instead of replacing them",
    timeRequired: "3-4 days",
    difficulty: "Intermediate",
    roi: "90%",
    materials: [
      { name: "Wood Filler", quantity: 1, unit: "kg", cost: "₹200", notes: "For gaps and imperfections" },
      { name: "Sandpaper (80, 120, 220 grit)", quantity: 5, unit: "sheets", cost: "₹300", notes: "Progressive sanding" },
      { name: "Primer", quantity: 1, unit: "liter", cost: "₹400", notes: "High-quality wood primer" },
      { name: "Wood Paint (Enamel)", quantity: 2, unit: "liters", cost: "₹1,200", notes: "Durable enamel finish" },
      { name: "Cabinet Handles/Knobs", quantity: 12, unit: "pieces", cost: "₹1,500", notes: "Chrome/stainless steel" },
    ],
    tools: [
      { name: "Drill Machine", rental: "₹200/day" },
      { name: "Sander (Orbital)", rental: "₹150/day" },
      { name: "Paintbrushes & Rollers", cost: "₹300" },
      { name: "Drop Sheet/Plastic", cost: "₹200" },
    ],
    steps: [
      {
        step: 1,
        title: "Preparation & Safety",
        details: "Remove all items from cabinets. Clear the kitchen and lay drop sheets. Wear safety goggles and mask.",
      },
      {
        step: 2,
        title: "Remove Cabinet Doors",
        details: "Use a drill/screwdriver to remove all cabinet doors. Label them with tape for easy reassembly.",
      },
      {
        step: 3,
        title: "Sanding",
        details: "Start with 80-grit sandpaper to remove old finish. Progress to 120, then 220-grit for smooth finish.",
      },
      {
        step: 4,
        title: "Fill Gaps",
        details: "Apply wood filler to any gaps or imperfections. Sand smooth after drying.",
      },
      {
        step: 5,
        title: "Priming",
        details: "Apply 2 coats of primer with 4-6 hours drying time between coats.",
      },
      {
        step: 6,
        title: "Painting",
        details: "Apply 2-3 coats of enamel paint. Use thin coats and maintain 4-6 hours drying between coats.",
      },
      {
        step: 7,
        title: "Replace Hardware",
        details: "Install new handles/knobs for a modern look. Use appropriate drill bits for your cabinet type.",
      },
      {
        step: 8,
        title: "Reassembly",
        details: "Reinstall cabinet doors carefully. Ensure hinges are properly aligned.",
      },
    ],
    totalCost: "₹3,900 - ₹15,000",
    costBreakdown: {
      "Materials": "₹3,600",
      "Hardware": "₹1,500",
      "Tool Rental": "₹700 (optional)",
    },
    tips: [
      "Do this project during summer for faster drying",
      "Use good quality paint for durable finish",
      "Wear mask during sanding to avoid dust inhalation",
      "Test paint color on a hidden area first",
      "Work in well-ventilated area",
    ],
    whereToShop: [
      "Home Centre / Decathlon",
      "Berger Paints / Asian Paints showroom",
      "Local hardware stores",
      "Amazon / Flipkart (for online ordering)",
    ],
  },
  "led-lighting-upgrade": {
    title: "LED Lighting Upgrade",
    description: "Upgrade old tube lights and bulbs to modern LED lighting",
    timeRequired: "1-2 days",
    difficulty: "Easy",
    roi: "85%",
    materials: [
      { name: "LED Tube Lights (18W)", quantity: 8, unit: "pieces", cost: "₹2,000", notes: "Daylight white 6500K" },
      { name: "LED Bulbs (9W)", quantity: 6, unit: "pieces", cost: "₹900", notes: "Warm white for bedrooms" },
      { name: "LED Strip Lights", quantity: 5, unit: "meters", cost: "₹1,500", notes: "For under-cabinet accent" },
      { name: "Connector Wires", quantity: 1, unit: "pack", cost: "₹200", notes: "For LED strips" },
    ],
    tools: [
      { name: "Ladder", rental: "Free (borrow)" },
      { name: "Basic Tools", cost: "₹100" },
    ],
    steps: [
      {
        step: 1,
        title: "Safety First",
        details: "Switch off electricity at the main breaker. Wait 5 minutes before touching lights.",
      },
      {
        step: 2,
        title: "Remove Old Lights",
        details: "Carefully unscrew and remove old tube lights and bulbs.",
      },
      {
        step: 3,
        title: "Install LED Tubes",
        details: "Insert LED tubes into existing fixtures. They fit in same slots as old tubes.",
      },
      {
        step: 4,
        title: "Install LED Bulbs",
        details: "Screw in LED bulbs to existing light sockets. No tools needed.",
      },
      {
        step: 5,
        title: "Install Strip Lights",
        details: "Clean surface area first. Peel backing and stick LED strips under cabinets/shelves.",
      },
      {
        step: 6,
        title: "Connect Wires",
        details: "Connect LED strip wires to power source or remote control.",
      },
      {
        step: 7,
        title: "Test All Lights",
        details: "Switch on electricity and test all lights. Check brightness and color.",
      },
    ],
    totalCost: "₹4,600 - ₹5,500",
    costBreakdown: {
      "LED Tubes": "₹2,000",
      "LED Bulbs": "₹900",
      "LED Strips": "₹1,500",
      "Wires/Accessories": "₹200",
    },
    tips: [
      "Choose 6500K (daylight) for living areas",
      "Choose 3000K (warm) for bedrooms and relaxation areas",
      "LEDs consume 75% less electricity than tube lights",
      "Expected payback in 8-12 months through electricity savings",
      "LEDs last 25,000+ hours (10+ years)",
    ],
    whereToShop: [
      "Philips / Havells authorized dealers",
      "Bajaj Electricals",
      "Local electrical shops",
      "Amazon / Flipkart",
    ],
  },
  "balcony-garden": {
    title: "Balcony/Indoor Garden Setup",
    description: "Create a beautiful green space with minimal maintenance plants",
    timeRequired: "1 day",
    difficulty: "Easy",
    roi: "75%",
    materials: [
      { name: "Vertical Planter", quantity: 2, unit: "pieces", cost: "₹1,500", notes: "Wall-mounted planters" },
      { name: "Soil (Potting Mix)", quantity: 10, unit: "kg", cost: "₹300", notes: "Ready-to-use mixture" },
      { name: "Seeds/Saplings", quantity: 6, unit: "pieces", cost: "₹500", notes: "Basil, mint, snake plant" },
      { name: "Ceramic Pots", quantity: 6, unit: "pieces", cost: "₹600", notes: "6-8 inch diameter" },
      { name: "Fertilizer", quantity: 1, unit: "kg", cost: "₹200", notes: "Organic NPK fertilizer" },
      { name: "Watering Can", quantity: 1, unit: "piece", cost: "₹150", notes: "1-2 liter capacity" },
    ],
    tools: [
      { name: "Gardening Gloves", cost: "₹100" },
      { name: "Small Spade", cost: "₹100" },
    ],
    steps: [
      {
        step: 1,
        title: "Choose Location",
        details: "Select spot with 4-6 hours sunlight. North-facing balconies work for shade plants.",
      },
      {
        step: 2,
        title: "Arrange Pots",
        details: "Place pots in visually appealing arrangement. Ensure drainage holes at bottom.",
      },
      {
        step: 3,
        title: "Fill with Soil",
        details: "Fill pots with potting mix. Leave 1-2 inches from top.",
      },
      {
        step: 4,
        title: "Plant Seeds/Saplings",
        details: "Plant seeds at recommended depth. Water immediately after planting.",
      },
      {
        step: 5,
        title: "Set Up Watering",
        details: "Water daily in morning. Check soil moisture before watering.",
      },
      {
        step: 6,
        title: "Add Fertilizer",
        details: "Add fertilizer every 2 weeks during growing season.",
      },
    ],
    totalCost: "₹3,350 - ₹5,000",
    costBreakdown: {
      "Planters": "₹1,500",
      "Soil": "₹300",
      "Plants/Seeds": "₹500",
      "Pots": "₹600",
      "Tools": "₹200",
    },
    tips: [
      "Start with easy plants: Mint, Basil, Money Plant, Snake Plant",
      "Group plants by water requirements",
      "Use organic compost for better growth",
      "Avoid overwatering - check soil before watering",
      "Rotate pots monthly for even growth",
    ],
    whereToShop: [
      "Local plant nurseries",
      "Garden centers like 'Garden at Your Door'",
      "Hardware stores",
      "Amazon / Flipkart (plants & seeds)",
    ],
  },
  "accent-wall": {
    title: "Accent Wall with Texture Paint",
    description: "Create focal point in room with textured paint instead of expensive wallpaper",
    timeRequired: "2-3 days",
    difficulty: "Easy",
    roi: "95%",
    materials: [
      { name: "Texture Paint", quantity: 20, unit: "kg", cost: "₹2,000", notes: "Ready-to-use texture" },
      { name: "Primer", quantity: 1, unit: "liter", cost: "₹400", notes: "Wall primer" },
      { name: "Paint Color", quantity: 1, unit: "liter", cost: "₹800", notes: "Accent color" },
      { name: "Drop Sheets", quantity: 3, unit: "pieces", cost: "₹300", notes: "Floor protection" },
      { name: "Painter's Tape", quantity: 1, unit: "roll", cost: "₹100", notes: "Edge protection" },
    ],
    tools: [
      { name: "Roller & Handle", cost: "₹400" },
      { name: "Paintbrushes", cost: "₹200" },
      { name: "Ladder", rental: "₹50/day" },
    ],
    steps: [
      {
        step: 1,
        title: "Prepare Wall",
        details: "Clean wall and remove any loose paint. Fill holes with putty.",
      },
      {
        step: 2,
        title: "Protect Area",
        details: "Use painter's tape to mark edges. Lay drop sheets on floor.",
      },
      {
        step: 3,
        title: "Prime Wall",
        details: "Apply primer coat. Allow 2-3 hours drying.",
      },
      {
        step: 4,
        title: "Apply Base Color",
        details: "Roll on base paint color. Allow 4-6 hours drying.",
      },
      {
        step: 5,
        title: "Mix Texture",
        details: "Mix texture paint according to package instructions.",
      },
      {
        step: 6,
        title: "Apply Texture",
        details: "Use textured roller or brush to apply design. Create patterns by rolling",
      },
      {
        step: 7,
        title: "Seal (Optional)",
        details: "Apply matte sealant for protection and durability.",
      },
    ],
    totalCost: "₹4,200 - ₹8,000",
    costBreakdown: {
      "Texture Paint": "₹2,000",
      "Primer": "₹400",
      "Paint Color": "₹800",
      "Tools": "₹600",
      "Protective Materials": "₹400",
    },
    tips: [
      "Choose one wall per room for best effect",
      "Avoid texture on walls with windows (looks uneven)",
      "Practice texture pattern on cardboard first",
      "Use lighter colors for small rooms",
      "Let dry completely (24 hours) before touching",
    ],
    whereToShop: [
      "Asian Paints / Berger Paints",
      "Nerolac showrooms",
      "Local paint dealers",
      "Hardware stores",
    ],
  },
};

export default function DIYGuide() {
  const [_location, setLocation] = useLocation();
  const [selectedGuide, setSelectedGuide] = useState<string | null>(null);

  const guide = selectedGuide ? DIY_GUIDES[selectedGuide] : null;

  if (guide) {
    return (
      <div className="min-h-screen bg-background py-12 px-4">
        <div className="container max-w-4xl">
          <Button 
            variant="outline" 
            onClick={() => setSelectedGuide(null)}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Guides
          </Button>

          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-primary mb-4">{guide.title}</h1>
            <p className="text-lg text-muted-foreground mb-6">{guide.description}</p>

            <div className="grid md:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-secondary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Time Required</p>
                      <p className="font-bold">{guide.timeRequired}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-blue-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">Difficulty</p>
                      <p className="font-bold">{guide.difficulty}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-green-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">Total Cost</p>
                      <p className="font-bold text-sm">{guide.totalCost}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-500" />
                    <div>
                      <p className="text-xs text-muted-foreground">Value ROI</p>
                      <p className="font-bold">{guide.roi}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <Tabs defaultValue="steps" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="steps">Steps</TabsTrigger>
              <TabsTrigger value="materials">Materials & Tools</TabsTrigger>
              <TabsTrigger value="tips">Tips & Resources</TabsTrigger>
            </TabsList>

            <TabsContent value="steps" className="space-y-4">
              {guide.steps.map((s: any) => (
                <Card key={s.step}>
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-secondary text-secondary-foreground font-bold">
                          {s.step}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2">{s.title}</h3>
                        <p className="text-muted-foreground">{s.details}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="materials" className="space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5" /> Materials Needed
                </h3>
                <Card>
                  <CardContent className="pt-6">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 font-semibold">Item</th>
                          <th className="text-center py-2 font-semibold">Qty</th>
                          <th className="text-right py-2 font-semibold">Est. Cost</th>
                          <th className="text-left py-2 font-semibold">Notes</th>
                        </tr>
                      </thead>
                      <tbody>
                        {guide.materials.map((m: any, i: number) => (
                          <tr key={i} className="border-b">
                            <td className="py-3">{m.name}</td>
                            <td className="text-center">{m.quantity} {m.unit}</td>
                            <td className="text-right font-semibold">{m.cost}</td>
                            <td className="text-muted-foreground">{m.notes}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Wrench className="h-5 w-5" /> Tools Required
                </h3>
                <Card>
                  <CardContent className="pt-6">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-2 font-semibold">Tool</th>
                          <th className="text-right py-2 font-semibold">Cost/Rental</th>
                        </tr>
                      </thead>
                      <tbody>
                        {guide.tools.map((t: any, i: number) => (
                          <tr key={i} className="border-b">
                            <td className="py-3">{t.name}</td>
                            <td className="text-right font-semibold">{t.rental || t.cost}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <DollarSign className="h-5 w-5" /> Cost Breakdown
                </h3>
                <Card>
                  <CardContent className="pt-6">
                    <div className="space-y-3">
                      {Object.entries(guide.costBreakdown).map(([label, cost]: [string, any]) => (
                        <div key={label} className="flex justify-between">
                          <span>{label}</span>
                          <span className="font-semibold">{cost}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="tips" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Pro Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {guide.tips.map((tip: string, i: number) => (
                      <li key={i} className="flex gap-3">
                        <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Where to Shop</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {guide.whereToShop.map((shop: string, i: number) => (
                      <Badge key={i} variant="secondary">{shop}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-serif font-bold text-primary mb-4">DIY Renovation Guides</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Complete step-by-step guides for budget-friendly home improvements with detailed cost breakdown and pro tips
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {Object.entries(DIY_GUIDES).map(([key, guide]: [string, any]) => (
            <Card 
              key={key} 
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedGuide(key)}
            >
              <CardHeader>
                <CardTitle className="text-xl">{guide.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{guide.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-blue-100 text-blue-700">{guide.timeRequired}</Badge>
                  <Badge className="bg-green-100 text-green-700">{guide.difficulty}</Badge>
                  <Badge className="bg-amber-100 text-amber-700">ROI: {guide.roi}</Badge>
                </div>

                <div className="text-sm font-semibold text-secondary">
                  Budget: {guide.totalCost}
                </div>

                <Button className="w-full" variant="outline">
                  View Full Guide →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
