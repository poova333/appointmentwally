import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Star,
  MapPin,
  Award,
  Clock,
  ChevronLeft,
  Check,
  CreditCard,
  Wallet,
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";

// Doctor List
const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    experience: "15 Years",
    rating: 4.9,
    reviews: 234,
    location: "Downtown Medical Center",
    consultationFee: 150,
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Neurologist",
    experience: "12 Years",
    rating: 4.8,
    reviews: 189,
    location: "Central Hospital",
    consultationFee: 120,
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Dr. Emily Williams",
    specialty: "Pediatrician",
    experience: "10 Years",
    rating: 4.9,
    reviews: 312,
    location: "Children's Health Clinic",
    consultationFee: 110,
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Dr. James Anderson",
    specialty: "Orthopedic Surgeon",
    experience: "18 Years",
    rating: 4.7,
    reviews: 156,
    location: "Sports Medicine Center",
    consultationFee: 180,
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop",
  },
];

const timeSlots = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

const BookAppointment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Find selected doctor
  const doctor = doctors.find((d) => d.id === Number(id));

  if (!doctor) {
    return (
      <Layout>
        <div className="p-10 text-center text-red-500 font-semibold">
          Doctor not found.
        </div>
      </Layout>
    );
  }

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    reason: "",
  });

  const handleNext = () => {
    if (currentStep === 1 && (!selectedDate || !selectedTime)) {
      toast({
        title: "Missing selection",
        description: "Choose a date and time to continue.",
        variant: "destructive",
      });
      return;
    }

    if (
      currentStep === 2 &&
      (!formData.name || !formData.email || !formData.phone)
    ) {
      toast({
        title: "Missing information",
        description: "Name, email, and phone are required.",
        variant: "destructive",
      });
      return;
    }

    setCurrentStep((prev) => prev + 1);
  };

  const handleConfirm = () => {
  const appointmentDetails = {
    doctorId: doctor.id,
    doctorName: doctor.name,
    specialty: doctor.specialty,
    date: selectedDate,
    time: selectedTime,
    patientName: formData.name,
    email: formData.email,
    phone: formData.phone,
    fee: doctor.consultationFee,
    paymentMethod,
  };

  // Navigate to DoctorAppointment page and pass data
  navigate("/docterappointment", { state: { appointment: appointmentDetails } });
};


  const getNextDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push({
        date: date.toISOString().split("T")[0],
        day: date.toLocaleDateString("en-US", { weekday: "short" }),
        dayNum: date.getDate(),
        month: date.toLocaleDateString("en-US", { month: "short" }),
      });
    }
    return days;
  };

  const steps = [
    { num: 1, title: "Select Date & Time" },
    { num: 2, title: "Patient Details" },
    { num: 3, title: "Confirm & Pay" },
  ];

  return (
    <Layout>
      <div className="bg-gradient-hero min-h-screen py-8">
        <div className="container-custom">
          {/* Back */}
          <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main */}
            <div className="lg:col-span-2">
              {/* Steps */}
              <div className="bg-card rounded-2xl p-6 mb-6">
                <div className="flex justify-between">
                  {steps.map((step, i) => (
                    <div key={step.num} className="flex-1 relative">
                      <div className="flex items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                            currentStep >= step.num
                              ? "bg-gradient-primary text-white"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {currentStep > step.num ? (
                            <Check className="w-5 h-5" />
                          ) : (
                            step.num
                          )}
                        </div>
                        {i < steps.length - 1 && (
                          <div
                            className={`flex-1 h-1 mx-2 rounded ${
                              currentStep > step.num
                                ? "bg-primary"
                                : "bg-secondary"
                            }`}
                          />
                        )}
                      </div>
                      <p className="text-sm mt-2 font-medium">{step.title}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step Content */}
              <div className="bg-card rounded-2xl p-6">
                {/* Step 1 */}
                {currentStep === 1 && (
                  <div className="animate-fade-in">
                    <h2 className="text-xl font-semibold mb-6">
                      Select Date & Time
                    </h2>

                    {/* Dates */}
                    <div className="mb-8">
                      <h3 className="font-medium mb-3">Choose Date</h3>
                      <div className="grid grid-cols-7 gap-2">
                        {getNextDays().map((day) => (
                          <button
                            key={day.date}
                            onClick={() => setSelectedDate(day.date)}
                            className={`p-3 rounded-xl text-center ${
                              selectedDate === day.date
                                ? "bg-gradient-primary text-white"
                                : "bg-secondary hover:bg-primary-light"
                            }`}
                          >
                            <div className="text-xs">{day.day}</div>
                            <div className="text-lg font-bold">
                              {day.dayNum}
                            </div>
                            <div className="text-xs">{day.month}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Times */}
                    <div>
                      <h3 className="font-medium mb-3">Choose Time Slot</h3>
                      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className={`p-3 rounded-xl text-sm ${
                              selectedTime === time
                                ? "bg-gradient-primary text-white"
                                : "bg-secondary hover:bg-primary-light"
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2 */}
                {currentStep === 2 && (
                  <div className="animate-fade-in">
                    <h2 className="text-xl font-semibold mb-6">
                      Patient Details
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Full Name *</Label>
                        <Input
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              name: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label>Email *</Label>
                        <Input
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              email: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label>Phone *</Label>
                        <Input
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              phone: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <Label>Reason</Label>
                        <Input
                          value={formData.reason}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              reason: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3 */}
                {currentStep === 3 && (
                  <div className="animate-fade-in">
                    <h2 className="text-xl font-semibold mb-6">
                      Confirm & Pay
                    </h2>

                    {/* Summary */}
                    <div className="bg-secondary rounded-xl p-4 mb-6">
                      <h3 className="font-medium mb-3">Booking Summary</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Date</span>
                          <span>{selectedDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Time</span>
                          <span>{selectedTime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Patient</span>
                          <span>{formData.name}</span>
                        </div>

                        <div className="flex justify-between border-t pt-2 mt-2 font-bold">
                          <span>Total</span>
                          <span>${doctor.consultationFee}</span>
                        </div>
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div>
                      <h3 className="font-medium mb-4">Payment Method</h3>
                      <RadioGroup
                        value={paymentMethod}
                        onValueChange={setPaymentMethod}
                        className="space-y-3"
                      >
                        <div className="flex items-center gap-3 bg-secondary p-4 rounded-xl">
                          <RadioGroupItem value="card" id="card" />
                          <Label htmlFor="card" className="flex items-center gap-3">
                            <CreditCard className="w-5 h-5 text-primary" />
                            Credit/Debit Card
                          </Label>
                        </div>

                        <div className="flex items-center gap-3 bg-secondary p-4 rounded-xl">
                          <RadioGroupItem value="wallet" id="wallet" />
                          <Label htmlFor="wallet" className="flex items-center gap-3">
                            <Wallet className="w-5 h-5 text-primary" />
                            Digital Wallet
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                )}

                {/* Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  <Button
                    variant="outline"
                    disabled={currentStep === 1}
                    onClick={() => setCurrentStep((prev) => prev - 1)}
                  >
                    Back
                  </Button>

                  {currentStep < 3 ? (
                    <Button onClick={handleNext}>Continue</Button>
                  ) : (
                    <Button
                      className="bg-gradient-accent hover:opacity-90"
                      onClick={handleConfirm}
                    >
                      Confirm & Pay ${doctor.consultationFee}
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-card rounded-2xl p-6 shadow-sm sticky top-24">
                <h3 className="font-semibold mb-4">Booking With</h3>

                <div className="flex gap-4 mb-4">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{doctor.name}</h4>
                    <p className="text-primary text-sm">{doctor.specialty}</p>

                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <Star className="w-4 h-4 text-warning fill-warning" />
                      {doctor.rating} ({doctor.reviews})
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Award className="w-4 h-4" />
                    {doctor.experience} Experience
                  </div>

                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {doctor.location}
                  </div>
                </div>

                <div className="mt-4 border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">
                      Consultation Fee
                    </span>
                    <span className="text-xl font-bold">
                      ${doctor.consultationFee}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BookAppointment;
