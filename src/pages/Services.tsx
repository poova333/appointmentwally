import { Link } from "react-router-dom";
import { Video, Building2, TestTube, Package, ArrowRight, Check } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: "teleconsultation",
    icon: Video,
    title: "Teleconsultation",
    description: "Connect with doctors through secure video calls.",
    features: ["24/7 availability", "Secure & private", "Instant prescriptions"],
    price: "Starting from $50",
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: "in-clinic",
    icon: Building2,
    title: "In-Clinic Visit",
    description: "Book in-person consultations.",
    features: ["Physical exam", "On-site diagnostics", "Specialists"],
    price: "Starting from $100",
    color: "bg-green-100 text-green-600",
  },
  {
    id: "lab-tests",
    icon: TestTube,
    title: "Lab Tests",
    description: "Home sample collection available.",
    features: ["Home collection", "Quick results", "Digital reports"],
    price: "Starting from $30",
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: "health-packages",
    icon: Package,
    title: "Health Packages",
    description: "Complete health checkups.",
    features: ["Full body", "Cardiac", "Diabetes"],
    price: "Starting from $199",
    color: "bg-orange-100 text-orange-600",
  },
];

const Services = () => {
  return (
    <Layout>
      <section className="py-16">
        <div className="container-custom grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.id} className="rounded-xl border p-8 shadow-sm">
              <div
                className={`w-16 h-16 ${service.color} rounded-xl flex items-center justify-center mb-4`}
              >
                <service.icon className="w-8 h-8" />
              </div>

              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>

              <ul className="space-y-2 mb-6">
                {service.features.map((f, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-600" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex justify-between items-center border-t pt-4">
                <span className="font-semibold">{service.price}</span>

                {/* ✅ REDIRECT */}
                <Link to={`/booking/${service.id}`}>
                  <Button className="bg-gradient-primary">
                    Book Now <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Services;
