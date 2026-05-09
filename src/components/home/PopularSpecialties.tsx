import { Link } from "react-router-dom";
import { 
  Heart, 
  Brain, 
  Eye, 
  Bone,
  Baby,
  Pill,
  Stethoscope,
  Activity
} from "lucide-react";

const specialties = [
  { icon: Heart, name: "Cardiology", doctors: 45, color: "bg-red-100 text-red-600" },
  { icon: Brain, name: "Neurology", doctors: 32, color: "bg-purple-100 text-purple-600" },
  { icon: Eye, name: "Ophthalmology", doctors: 28, color: "bg-blue-100 text-blue-600" },
  { icon: Bone, name: "Orthopedics", doctors: 38, color: "bg-orange-100 text-orange-600" },
  { icon: Baby, name: "Pediatrics", doctors: 52, color: "bg-pink-100 text-pink-600" },
  { icon: Pill, name: "Dermatology", doctors: 35, color: "bg-green-100 text-green-600" },
  { icon: Stethoscope, name: "General Medicine", doctors: 68, color: "bg-teal-100 text-teal-600" },
  { icon: Activity, name: "Pulmonology", doctors: 24, color: "bg-cyan-100 text-cyan-600" },
];

const PopularSpecialties = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Popular Specialties</h2>
          <p className="section-subtitle mx-auto">
            Browse through our wide range of medical specialties and find the right doctor for you.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {specialties.map((specialty, i) => (
            <Link
              key={i}
              to={`/doctors?specialty=${specialty.name.toLowerCase()}`}
              className="card-hover p-6 text-center group"
            >
              <div className={`w-16 h-16 ${specialty.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <specialty.icon className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-1">{specialty.name}</h3>
              <p className="text-sm text-muted-foreground">{specialty.doctors} Doctors</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link 
            to="/doctors" 
            className="text-primary font-medium hover:underline inline-flex items-center gap-2"
          >
            View All Specialties →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularSpecialties;
