import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, CheckCircle2, Home, MapPin, DollarSign, Target } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const STEPS = [
  {
    title: "Property Type",
    description: "What type of property do you own?",
    icon: Home,
    options: [
      { value: "apartment", label: "Apartment/Flat" },
      { value: "house", label: "Independent House" },
      { value: "villa", label: "Villa/Row House" },
      { value: "townhouse", label: "Townhouse" },
    ],
  },
  {
    title: "Location",
    description: "Which city/area is your property in?",
    icon: MapPin,
    options: [
      { value: "delhi", label: "Delhi/NCR" },
      { value: "mumbai", label: "Mumbai" },
      { value: "bangalore", label: "Bangalore" },
      { value: "pune", label: "Pune" },
      { value: "hyderabad", label: "Hyderabad" },
      { value: "chennai", label: "Chennai" },
    ],
  },
  {
    title: "Budget",
    description: "What's your renovation budget?",
    icon: DollarSign,
    options: [
      { value: "10k", label: "Under ₹10,000" },
      { value: "25k", label: "₹10k - ₹25k" },
      { value: "50k", label: "₹25k - ₹50k" },
      { value: "100k", label: "₹50k - ₹1 Lakh" },
      { value: "unlimited", label: "₹1 Lakh+" },
    ],
  },
  {
    title: "Primary Goal",
    description: "What's your main focus?",
    icon: Target,
    options: [
      { value: "resale", label: "Increase Resale Value" },
      { value: "comfort", label: "Improve Comfort & Aesthetics" },
      { value: "energy", label: "Save Energy & Utilities" },
      { value: "smart", label: "Smart Home Features" },
    ],
  },
];

export default function GuidedRecommendations() {
  const [_location, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const step = STEPS[currentStep];
  const progress = ((currentStep + 1) / STEPS.length) * 100;
  const StepIcon = step.icon;

  const handleSelect = (value: string) => {
    setAnswers({ ...answers, [step.title.toLowerCase().replace(" ", "")]: value });
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit and go to recommendations
      const params = new URLSearchParams();
      params.append("propertyType", answers.propertytype || "property");
      params.append("location", answers.location || "your area");
      params.append("budget", answers.budget || "50k");
      params.append("goal", answers.primarygoal || "general");
      setLocation(`/recommendations?${params.toString()}`);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isAnswered = Object.keys(answers).length > currentStep;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="max-w-2xl mx-auto"
      >
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-primary">Step {currentStep + 1} of {STEPS.length}</h2>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Card */}
        <Card className="shadow-xl border-0">
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center mb-4">
              <div className="p-3 rounded-full bg-secondary/10">
                <StepIcon className="h-6 w-6 text-secondary" />
              </div>
            </div>
            <CardTitle className="text-2xl">{step.title}</CardTitle>
            <CardDescription className="text-base">{step.description}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <RadioGroup 
              value={answers[step.title.toLowerCase().replace(" ", "")] || ""} 
              onValueChange={handleSelect}
            >
              <div className="space-y-3">
                {step.options.map((option) => (
                  <motion.div
                    key={option.value}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={() => handleSelect(option.value)}
                  >
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label htmlFor={option.value} className="flex-1 cursor-pointer font-medium">
                      {option.label}
                    </Label>
                  </motion.div>
                ))}
              </div>
            </RadioGroup>

            {/* Navigation */}
            <div className="flex gap-4 mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="flex-1"
              >
                <ArrowLeft className="h-4 w-4 mr-2" /> Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={!isAnswered}
                className="flex-1 bg-secondary hover:bg-secondary/90"
              >
                {currentStep === STEPS.length - 1 ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" /> See Recommendations
                  </>
                ) : (
                  <>
                    Next <ArrowRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Progress Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${
                i <= currentStep ? "bg-secondary w-8" : "bg-muted w-2"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
