import { db } from "./index";
import { improvementIdeas, properties } from "../shared/schema";

async function seed() {
  console.log("Seeding database...");

  // Seed improvement ideas
  await db.insert(improvementIdeas).values([
    {
      title: "Kitchen Cabinet Refinishing",
      category: "Interior",
      roi: 90,
      cost: "Low",
      description: "Instead of replacing, repaint existing cabinets and change handles for a modern look under ₹15,000."
    },
    {
      title: "LED Lighting Upgrade",
      category: "Energy",
      roi: 85,
      cost: "Low",
      description: "Replace old tube lights with warm white LEDs and add strip lights under cabinets. Instant ambiance."
    },
    {
      title: "Balcony / Indoor Garden",
      category: "Decor",
      roi: 75,
      cost: "Low",
      description: "Add vertical planters, Tulsi pot, and easy-maintenance plants like Snake Plant or Money Plant."
    },
    {
      title: "Accent Wall (Texture Paint)",
      category: "Interior",
      roi: 95,
      cost: "Low",
      description: "Create a focal point in the living room using texture paint or stencils instead of expensive wallpaper."
    },
    {
      title: "Bathroom Fixture Update",
      category: "Interior",
      roi: 80,
      cost: "Low",
      description: "Replace old plastic taps with chrome-finish faucets and a new showerhead. Huge visual upgrade."
    },
    {
      title: "Safety Door / Grill Paint",
      category: "Exterior",
      roi: 60,
      cost: "Low",
      description: "Fresh coat of paint on window grills and the main safety door improves curb appeal and rust protection."
    }
  ]);

  // Seed properties
  await db.insert(properties).values([
    {
      title: "Affordable Family Apartment",
      location: "Hinjewadi, Pune",
      price: "₹65 Lakhs",
      beds: 2,
      baths: 2,
      sqft: 950,
      type: "Apartment",
      rating: "4.5",
      tag: "Great Value",
      imageUrl: "/assets/generated_images/middle_class_indian_housing_society_apartment_complex.png"
    },
    {
      title: "Spacious 3BHK Flat",
      location: "Noida Extension, NCR",
      price: "₹85 Lakhs",
      beds: 3,
      baths: 2,
      sqft: 1450,
      type: "Apartment",
      rating: "4.4",
      tag: "Family Friendly",
      imageUrl: "/assets/generated_images/middle_class_indian_housing_society_apartment_complex.png"
    },
    {
      title: "Gated Community Row House",
      location: "Sarjapur Road, Bangalore",
      price: "₹1.2 Cr",
      beds: 3,
      baths: 3,
      sqft: 1800,
      type: "Row House",
      rating: "4.7",
      tag: "Secure Living",
      imageUrl: "/assets/generated_images/modern_gated_community_villa_in_bangalore.png"
    },
    {
      title: "Modern Suburban Home",
      location: "Tambaram, Chennai",
      price: "₹90 Lakhs",
      beds: 3,
      baths: 3,
      sqft: 1600,
      type: "Independent House",
      rating: "4.6",
      tag: "Upcoming Area",
      imageUrl: "/assets/generated_images/middle_class_indian_housing_society_apartment_complex.png"
    },
    {
      title: "Resale Apartment",
      location: "Dwarka, New Delhi",
      price: "₹1.1 Cr",
      beds: 3,
      baths: 2,
      sqft: 1300,
      type: "Apartment",
      rating: "4.3",
      tag: "Near Metro",
      imageUrl: "/assets/generated_images/modern_high-rise_indian_apartment_interior.png"
    },
    {
      title: "Budget Friendly Flat",
      location: "Rajarhat, Kolkata",
      price: "₹45 Lakhs",
      beds: 2,
      baths: 1,
      sqft: 850,
      type: "Apartment",
      rating: "4.2",
      tag: "First Home",
      imageUrl: "/assets/generated_images/middle_class_indian_housing_society_apartment_complex.png"
    }
  ]);

  console.log("Database seeded successfully!");
}

seed().catch(console.error);
