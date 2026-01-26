"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Heart, Calendar, User, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Service {
  id: string;
  name: string;
  category: 'hands' | 'toes' | 'extras';
  price: number;
  duration: number;
  description: string;
}

interface BookingData {
  services: Service[];
  date: string;
  time: string;
  customerInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    notes: string;
  };
}

const services: Service[] = [
  // Hands
  { id: 'classic-mani', name: 'Classic Manicure', category: 'hands', price: 25, duration: 30, description: 'Shape, buff, cuticle care, and polish' },
  { id: 'gel-mani', name: 'Gel Manicure', category: 'hands', price: 40, duration: 45, description: 'Long-lasting gel polish with LED curing' },
  { id: 'acrylic-full', name: 'Acrylic Full Set', category: 'hands', price: 55, duration: 90, description: 'Full acrylic extensions with shape of choice' },
  { id: 'acrylic-fill', name: 'Acrylic Fill', category: 'hands', price: 40, duration: 60, description: 'Maintenance fill for existing acrylics' },
  
  // Toes
  { id: 'luxury-pedi', name: 'Luxury Pedicure', category: 'toes', price: 50, duration: 60, description: 'Full pedicure with massage and gel polish' },
  { id: 'classic-pedi', name: 'Classic Pedicure', category: 'toes', price: 35, duration: 45, description: 'Basic pedicure with regular polish' },
  
  // Extras
  { id: 'nail-art', name: 'Nail Art (per nail)', category: 'extras', price: 5, duration: 10, description: 'Custom designs, gems, or hand-painted art' },
  { id: 'chrome', name: 'Chrome Finish', category: 'extras', price: 10, duration: 15, description: 'Mirror chrome finish' },
  { id: 'gems', name: 'Gems & Charms', category: 'extras', price: 3, duration: 5, description: 'Individual gems or charms' },
];

const timeSlots = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM'
];

interface BookingFlowProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingFlow({ isOpen, onClose }: BookingFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [bookingData, setBookingData] = useState<BookingData>({
    services: [],
    date: '',
    time: '',
    customerInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      notes: ''
    }
  });

  const [heartAnimations, setHeartAnimations] = useState<{[key: string]: boolean}>({});

  if (!isOpen) return null;

  const toggleService = (service: Service) => {
    const isSelected = selectedServices.find(s => s.id === service.id);
    
    if (isSelected) {
      setSelectedServices(prev => prev.filter(s => s.id !== service.id));
    } else {
      setSelectedServices(prev => [...prev, service]);
      // Heart animation
      setHeartAnimations(prev => ({ ...prev, [service.id]: true }));
      setTimeout(() => {
        setHeartAnimations(prev => ({ ...prev, [service.id]: false }));
      }, 600);
    }
  };

  const calculateTotal = () => {
    const subtotal = selectedServices.reduce((sum, service) => sum + service.price, 0);
    const platformFee = subtotal * 0.15; // 15% platform fee
    return { subtotal, platformFee, total: subtotal + platformFee };
  };

  const nextStep = () => {
    if (currentStep < 4) {
      if (currentStep === 1) {
        setBookingData(prev => ({ ...prev, services: selectedServices }));
      }
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    // Here you would typically send the booking data to your API
    console.log('Booking submitted:', bookingData);
    // For now, just close the modal
    onClose();
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-serif font-semibold mb-2">Choose Your Services</h3>
              <p className="text-muted-foreground">Select the services you'd like to book</p>
            </div>

            {/* Hands Services */}
            <div>
              <h4 className="font-semibold text-lg mb-4 text-primary">Hands</h4>
              <div className="grid gap-3">
                {services.filter(s => s.category === 'hands').map(service => (
                  <div
                    key={service.id}
                    onClick={() => toggleService(service)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all relative ${
                      selectedServices.find(s => s.id === service.id)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-semibold">{service.name}</h5>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">{service.duration} min</p>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-primary">${service.price}</span>
                        {heartAnimations[service.id] && (
                          <Heart className="w-4 h-4 text-red-500 absolute top-2 right-2 animate-ping" fill="currentColor" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Toes Services */}
            <div>
              <h4 className="font-semibold text-lg mb-4 text-primary">Toes</h4>
              <div className="grid gap-3">
                {services.filter(s => s.category === 'toes').map(service => (
                  <div
                    key={service.id}
                    onClick={() => toggleService(service)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all relative ${
                      selectedServices.find(s => s.id === service.id)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-semibold">{service.name}</h5>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">{service.duration} min</p>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-primary">${service.price}</span>
                        {heartAnimations[service.id] && (
                          <Heart className="w-4 h-4 text-red-500 absolute top-2 right-2 animate-ping" fill="currentColor" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Extras */}
            <div>
              <h4 className="font-semibold text-lg mb-4 text-primary">Extras</h4>
              <div className="grid gap-3">
                {services.filter(s => s.category === 'extras').map(service => (
                  <div
                    key={service.id}
                    onClick={() => toggleService(service)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all relative ${
                      selectedServices.find(s => s.id === service.id)
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-semibold">{service.name}</h5>
                        <p className="text-sm text-muted-foreground">{service.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">{service.duration} min</p>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-primary">${service.price}</span>
                        {heartAnimations[service.id] && (
                          <Heart className="w-4 h-4 text-red-500 absolute top-2 right-2 animate-ping" fill="currentColor" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {selectedServices.length > 0 && (
              <div className="bg-primary/5 p-4 rounded-lg">
                <h5 className="font-semibold mb-2">Selected Services:</h5>
                {selectedServices.map(service => (
                  <div key={service.id} className="flex justify-between text-sm">
                    <span>{service.name}</span>
                    <span>${service.price}</span>
                  </div>
                ))}
                <div className="border-t mt-2 pt-2 font-semibold">
                  <div className="flex justify-between">
                    <span>Total:</span>
                    <span>${calculateTotal().total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-serif font-semibold mb-2">Select Date & Time</h3>
              <p className="text-muted-foreground">Choose your preferred appointment slot</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="date">Preferred Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={bookingData.date}
                  onChange={(e) => setBookingData(prev => ({ ...prev, date: e.target.value }))}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <Label>Available Time Slots</Label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      onClick={() => setBookingData(prev => ({ ...prev, time }))}
                      className={`p-2 text-sm border rounded transition-colors ${
                        bookingData.time === time
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-serif font-semibold mb-2">Your Information</h3>
              <p className="text-muted-foreground">Tell us about yourself</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={bookingData.customerInfo.firstName}
                    onChange={(e) => setBookingData(prev => ({
                      ...prev,
                      customerInfo: { ...prev.customerInfo, firstName: e.target.value }
                    }))}
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={bookingData.customerInfo.lastName}
                    onChange={(e) => setBookingData(prev => ({
                      ...prev,
                      customerInfo: { ...prev.customerInfo, lastName: e.target.value }
                    }))}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={bookingData.customerInfo.email}
                  onChange={(e) => setBookingData(prev => ({
                    ...prev,
                    customerInfo: { ...prev.customerInfo, email: e.target.value }
                  }))}
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={bookingData.customerInfo.phone}
                  onChange={(e) => setBookingData(prev => ({
                    ...prev,
                    customerInfo: { ...prev.customerInfo, phone: e.target.value }
                  }))}
                />
              </div>

              <div>
                <Label htmlFor="notes">Inspiration Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Share any design ideas, inspiration, or special requests..."
                  value={bookingData.customerInfo.notes}
                  onChange={(e) => setBookingData(prev => ({
                    ...prev,
                    customerInfo: { ...prev.customerInfo, notes: e.target.value }
                  }))}
                />
              </div>
            </div>
          </div>
        );

      case 4:
        const { subtotal, platformFee, total } = calculateTotal();
        return (
          <div className="space-y-6">
            <div className="text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-serif font-semibold mb-2">Review Your Booking</h3>
              <p className="text-muted-foreground">Please review your appointment details</p>
            </div>

            <div className="space-y-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Services:</h4>
                {selectedServices.map(service => (
                  <div key={service.id} className="flex justify-between text-sm">
                    <span>{service.name}</span>
                    <span>${service.price}</span>
                  </div>
                ))}
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Appointment:</h4>
                <p className="text-sm">Date: {bookingData.date}</p>
                <p className="text-sm">Time: {bookingData.time}</p>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Contact:</h4>
                <p className="text-sm">{bookingData.customerInfo.firstName} {bookingData.customerInfo.lastName}</p>
                <p className="text-sm">{bookingData.customerInfo.email}</p>
                <p className="text-sm">{bookingData.customerInfo.phone}</p>
              </div>

              <div className="bg-primary/5 p-4 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Platform Fee (15%):</span>
                  <span>${platformFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg border-t pt-2 mt-2">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="text-center text-sm text-muted-foreground">
                <p>A $20 deposit will be required to confirm your booking</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-background rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div className="flex items-center gap-4">
            {currentStep > 1 && (
              <button onClick={prevStep} className="p-1 hover:bg-muted rounded">
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            <h2 className="text-xl font-serif font-semibold">Book Appointment</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress */}
        <div className="px-6 py-4 border-b">
          <div className="flex items-center justify-between text-sm">
            <span className={currentStep >= 1 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              Services
            </span>
            <span className={currentStep >= 2 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              Date & Time
            </span>
            <span className={currentStep >= 3 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              Your Info
            </span>
            <span className={currentStep >= 4 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              Confirm
            </span>
          </div>
          <div className="w-full bg-muted h-2 rounded-full mt-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {renderStep()}
        </div>

        {/* Footer */}
        <div className="p-6 border-t flex justify-between">
          <div>
            {currentStep > 1 && (
              <Button variant="outline" onClick={prevStep}>
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
          </div>
          <div>
            {currentStep < 4 ? (
              <Button 
                onClick={nextStep}
                disabled={currentStep === 1 && selectedServices.length === 0}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                Confirm Booking
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}