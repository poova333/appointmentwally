import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, Star, MapPin, Award, Clock, ChevronDown } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const specialties = [
  "All Specialties",
  "Cardiology",
  "Neurology",
  "Ophthalmology",
  "Orthopedics",
  "Pediatrics",
  "Dermatology",
  "General Medicine",
  "Pulmonology",
];

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Cardiologist",
    experience: "15 Years",
    rating: 4.9,
    reviews: 234,
    location: "Downtown Medical Center",
    available: true,
    consultationFee: "$150",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
    languages: ["English", "Spanish"],
    nextSlot: "Today, 3:00 PM",
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Neurologist",
    experience: "12 Years",
    rating: 4.8,
    reviews: 189,
    location: "Central Hospital",
    available: true,
    consultationFee: "$180",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
    languages: ["English", "Mandarin"],
    nextSlot: "Today, 5:00 PM",
  },
  {
    id: 3,
    name: "Dr. Emily Williams",
    specialty: "Pediatrician",
    experience: "10 Years",
    rating: 4.9,
    reviews: 312,
    location: "Children's Health Clinic",
    available: true,
    consultationFee: "$120",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
    languages: ["English"],
    nextSlot: "Tomorrow, 10:00 AM",
  },
  {
    id: 4,
    name: "Dr. James Anderson",
    specialty: "Orthopedic Surgeon",
    experience: "18 Years",
    rating: 4.7,
    reviews: 156,
    location: "Sports Medicine Center",
    available: false,
    consultationFee: "$200",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop",
    languages: ["English", "French"],
    nextSlot: "Dec 12, 9:00 AM",
  },
  {
    id: 5,
    name: "Dr. Lisa Park",
    specialty: "Dermatologist",
    experience: "8 Years",
    rating: 4.8,
    reviews: 201,
    location: "Skin Care Clinic",
    available: true,
    consultationFee: "$140",
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=300&h=300&fit=crop",
    languages: ["English", "Korean"],
    nextSlot: "Today, 4:30 PM",
  },
  {
    id: 6,
    name: "Dr. David Miller",
    specialty: "General Medicine",
    experience: "20 Years",
    rating: 4.9,
    reviews: 445,
    location: "Downtown Medical Center",
    available: true,
    consultationFee: "$100",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&h=300&fit=crop",
    languages: ["English"],
    nextSlot: "Today, 2:00 PM",
  },
];

const Doctors = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === "All Specialties" || 
      doctor.specialty.includes(selectedSpecialty.replace("ology", "ologist").replace("rics", "rician"));
    return matchesSearch && matchesSpecialty;
  });

  return (
    <Layout>
      {/* Hero Banner */}
      <section className="bg-gradient-hero py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">
            Find Your <span className="gradient-text">Doctor</span>
          </h1>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Search from our network of 500+ verified doctors across all specialties
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto bg-card rounded-2xl shadow-md p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search doctors, specialties..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                <SelectTrigger className="md:w-48">
                  <SelectValue placeholder="Specialty" />
                </SelectTrigger>
                <SelectContent>
                  {specialties.map((specialty) => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button className="bg-gradient-primary hover:opacity-90">
                <Filter className="w-4 h-4 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors List */}
      <section className="py-12 bg-background">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <p className="text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{filteredDoctors.length}</span> doctors
            </p>
            <Select defaultValue="rating">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="experience">Most Experienced</SelectItem>
                <SelectItem value="fee-low">Fee: Low to High</SelectItem>
                <SelectItem value="fee-high">Fee: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="card-hover p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-32 h-32 rounded-2xl object-cover mx-auto md:mx-0"
                  />
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                      <div>
                        <h3 className="font-heading font-semibold text-xl mb-1">{doctor.name}</h3>
                        <p className="text-primary font-medium mb-2">{doctor.specialty}</p>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                          <span className="flex items-center gap-1">
                            <Award className="w-4 h-4" />
                            {doctor.experience}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-warning fill-warning" />
                            {doctor.rating} ({doctor.reviews} reviews)
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {doctor.location}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-muted-foreground">Languages:</span>
                          {doctor.languages.map((lang) => (
                            <span key={lang} className="bg-secondary px-2 py-1 rounded-md">
                              {lang}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="text-center md:text-right">
                        <div className="text-2xl font-heading font-bold text-foreground mb-1">
                          {doctor.consultationFee}
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">Consultation Fee</p>
                        
                        {doctor.available ? (
                          <div className="flex items-center gap-2 text-sm text-success mb-4 justify-center md:justify-end">
                            <Clock className="w-4 h-4" />
                            Next: {doctor.nextSlot}
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 justify-center md:justify-end">
                            <Clock className="w-4 h-4" />
                            Next: {doctor.nextSlot}
                          </div>
                        )}
                        
                        <Button className="bg-gradient-primary hover:opacity-90" asChild>
                          <Link to={`/book/${doctor.id}`}>Book Appointment</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Doctors;
