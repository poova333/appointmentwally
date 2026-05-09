import { Heart, Shield, Activity, Thermometer } from "lucide-react";

const diseases = [
  {
    icon: Heart,
    title: "Cardiovascular Disease",
    description: "Prevention and management of heart conditions with regular checkups and lifestyle modifications.",
    color: "bg-red-100 text-red-600",
  },
  {
    icon: Activity,
    title: "Diabetes Management",
    description: "Comprehensive diabetes care including monitoring, medication, and dietary guidance.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Shield,
    title: "Cancer Prevention",
    description: "Early screening programs and preventive care to detect and prevent various cancers.",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Thermometer,
    title: "Infectious Diseases",
    description: "Expert care for infectious diseases with advanced diagnostic and treatment protocols.",
    color: "bg-orange-100 text-orange-600",
  },
];

const DiseaseControl = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">Disease Control & Prevention</h2>
          <p className="section-subtitle mx-auto">
            Our specialized programs focus on prevention, early detection, and management 
            of common health conditions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {diseases.map((disease, i) => (
            <div key={i} className="card-hover p-6 text-center">
              <div className={`w-16 h-16 ${disease.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <disease.icon className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-3">{disease.title}</h3>
              <p className="text-sm text-muted-foreground">{disease.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiseaseControl;
