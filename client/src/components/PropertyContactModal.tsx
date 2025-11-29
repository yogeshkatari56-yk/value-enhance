import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

interface PropertyContactModalProps {
  propertyTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

export function PropertyContactModal({ propertyTitle, isOpen, onClose }: PropertyContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Contact Request Sent",
      description: "An agent will contact you within 2 hours.",
    });
    setFormData({ name: "", phone: "", email: "", message: "" });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Contact Agent - {propertyTitle}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Agent Info */}
          <div className="p-4 bg-secondary/5 rounded-lg space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Raj Kumar</p>
                <p className="text-sm text-muted-foreground">Senior Advisor</p>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-2">
            <a href="tel:+918800123456" className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted transition">
              <Phone className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Call Agent</p>
                <p className="font-semibold">+91 8800 123456</p>
              </div>
            </a>
            <a href="mailto:agent@propvalue.com" className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted transition">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-semibold">agent@propvalue.com</p>
              </div>
            </a>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Your Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your name"
                required
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your interest in this property..."
                rows={3}
              />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Send Inquiry
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
