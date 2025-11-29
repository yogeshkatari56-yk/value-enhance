CREATE TABLE "improvement_ideas" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"category" text NOT NULL,
	"roi" integer NOT NULL,
	"cost" text NOT NULL,
	"description" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "properties" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"location" text NOT NULL,
	"price" text NOT NULL,
	"beds" integer NOT NULL,
	"baths" integer NOT NULL,
	"sqft" integer NOT NULL,
	"type" text NOT NULL,
	"rating" text NOT NULL,
	"tag" text NOT NULL,
	"image_url" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "property_evaluations" (
	"id" serial PRIMARY KEY NOT NULL,
	"property_type" text NOT NULL,
	"size" integer NOT NULL,
	"location" text NOT NULL,
	"budget" integer NOT NULL,
	"goal" text NOT NULL,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" varchar(255) NOT NULL,
	"password" text NOT NULL,
	"name" varchar(255) NOT NULL,
	"created_at" timestamp DEFAULT now(),
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
