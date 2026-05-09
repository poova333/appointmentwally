import { Award, Users, Building2, Clock } from "lucide-react";
import hospitalImage from "@/assets/hospital-building.jpg";

const stats = [
  { icon: Users, value: "50,000+", label: "Happy Patients" },
  { icon: Award, value: "25+", label: "Years Experience" },
  { icon: Building2, value: "10", label: "Locations" },
  { icon: Clock, value: "24/7", label: "Emergency Care" },
];

const AboutHospital = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative">
            <img
              src={hospitalImage}
              alt="MediCare Hospital Building"
              className="w-full rounded-3xl shadow-lg"
            />
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-card rounded-2xl shadow-lg p-6 max-w-xs hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading font-semibold">Award Winning</h4>
                  <p className="text-sm text-muted-foreground">Best Hospital 2023</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <h2 className="section-title">
              About Our <span className="gradient-text">Hospital</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              MediCare has been at the forefront of healthcare excellence for over two decades. 
              Our state-of-the-art facilities and dedicated team of medical professionals 
              are committed to providing the highest quality of patient care.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We believe in a patient-first approach, combining advanced medical technology 
              with compassionate care to ensure the best possible outcomes for every individual 
              who walks through our doors.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-heading font-bold text-2xl text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHospital;
