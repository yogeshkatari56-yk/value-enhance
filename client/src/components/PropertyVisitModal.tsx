import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

interface PropertyVisitModalProps {
  propertyTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

const AVAILABLE_SLOTS = [
  "9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

export function PropertyVisitModal({ propertyTitle, isOpen, onClose }: PropertyVisitModalProps) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [visitors, setVisitors] = useState("2");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time) {
      toast({
        title: "Please select date and time",
        description: "Both fields are required",
      });
      return;
    }
    toast({
      title: "Visit Scheduled Successfully",
      description: `Your site visit is scheduled for ${date} at ${time}`,
    });
    setDate("");
    setTime("");
    setVisitors("2");
    onClose();
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 30);
  const maxDateStr = maxDate.toISOString().split('T')[0];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Schedule Site Visit</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Property Info */}
          <div className="p-4 bg-secondary/5 rounded-lg">
            <p className="text-sm text-muted-foreground">Property</p>
            <p className="font-semibold">{propertyTitle}</p>
          </div>

          {/* Date Selection */}
          <div>
            <Label htmlFor="date" className="flex items-center gap-2 mb-2">
              <Calendar className="h-4 w-4" /> Select Date
            </Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={minDate}
              max={maxDateStr}
              required
            />
            <p className="text-xs text-muted-foreground mt-1">Select a date from tomorrow onwards</p>
          </div>

          {/* Time Selection */}
          <div>
            <Label htmlFor="time" className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4" /> Select Time Slot
            </Label>
            <Select value={time} onValueChange={setTime}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a time" />
              </SelectTrigger>
              <SelectContent>
                {AVAILABLE_SLOTS.map((slot) => (
                  <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Number of Visitors */}
          <div>
            <Label htmlFor="visitors" className="flex items-center gap-2 mb-2">
              <Users className="h-4 w-4" /> Number of Visitors
            </Label>
            <Select value={visitors} onValueChange={setVisitors}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 Person</SelectItem>
                <SelectItem value="2">2 People</SelectItem>
                <SelectItem value="3">3 People</SelectItem>
                <SelectItem value="4">4+ People</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Info Box */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-xs text-blue-900">
              ✓ Agent will meet you 10 minutes before the scheduled time<br/>
              ✓ Visit duration: 30-45 minutes<br/>
              ✓ Free tea/coffee at site office
            </p>
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
            Confirm Visit
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
