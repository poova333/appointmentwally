import { Shield, Clock, Users, Award, Heart, Stethoscope } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Verified Doctors",
    description: "All our doctors are verified and experienced professionals",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Round the clock emergency and consultation services",
  },
  {
    icon: Users,
    title: "Patient-Centric Care",
    description: "Personalized treatment plans for every patient",
  },
  {
    icon: Award,
    title: "Award Winning",
    description: "Recognized for excellence in healthcare delivery",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative">
            <div className="relative bg-gradient-primary rounded-3xl p-8 lg:p-12">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card rounded-2xl p-6 shadow-md">
                  <Heart className="w-12 h-12 text-accent mb-4" />
                  <h4 className="font-heading font-semibold text-lg mb-2">Cardiac Care</h4>
                  <p className="text-sm text-muted-foreground">Expert heart specialists</p>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-md mt-8">
                  <Stethoscope className="w-12 h-12 text-primary mb-4" />
                  <h4 className="font-heading font-semibold text-lg mb-2">General Medicine</h4>
                  <p className="text-sm text-muted-foreground">Comprehensive care</p>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-md col-span-2">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">98%</span>
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-lg">Patient Satisfaction</h4>
                      <p className="text-sm text-muted-foreground">Based on 50,000+ reviews</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-primary/10 rounded-3xl" />
          </div>

          {/* Right Content */}
          <div>
            <h2 className="section-title">
              Why Choose <span className="gradient-text">MediCare</span>?
            </h2>
            <p className="section-subtitle mb-8">
              We provide comprehensive healthcare solutions with a focus on quality, 
              accessibility, and patient satisfaction.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <div 
                  key={i} 
                  className="flex gap-4 p-4 rounded-xl hover:bg-secondary transition-colors"
                >
                  <div className="w-12 h-12 bg-primary-light rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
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

export default WhyChooseUs;
