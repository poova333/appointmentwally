import { Link } from "react-router-dom";
import { Star, MapPin, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop",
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
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop",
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
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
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
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop",
  },
];

const TopDoctors = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h2 className="section-title mb-2">Top Rated Doctors</h2>
            <p className="section-subtitle">
              Meet our highly experienced and trusted healthcare professionals.
            </p>
          </div>
          <Link to="/doctors">
            <Button variant="outline">View All Doctors</Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="card-hover overflow-hidden group">
              <div className="relative">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-48 object-cover"
                />
                {doctor.available ? (
                  <span className="absolute top-3 right-3 bg-success text-success-foreground text-xs px-2 py-1 rounded-full">
                    Available Today
                  </span>
                ) : (
                  <span className="absolute top-3 right-3 bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
                    Next Available: Tomorrow
                  </span>
                )}
              </div>
              
              <div className="p-5">
                <h3 className="font-heading font-semibold text-lg mb-1">{doctor.name}</h3>
                <p className="text-primary font-medium text-sm mb-3">{doctor.specialty}</p>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Award className="w-4 h-4" />
                    {doctor.experience}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-warning fill-warning" />
                    {doctor.rating} ({doctor.reviews})
                  </span>
                </div>
                
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  {doctor.location}
                </div>

                <Button 
                  className="w-full bg-gradient-primary hover:opacity-90" 
                  asChild
                >
                  <Link to={`/book/${doctor.id}`}>Book Appointment</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopDoctors;
