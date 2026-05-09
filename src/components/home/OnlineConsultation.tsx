import { Link } from "react-router-dom";
import { Video, Clock, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import teleconsultImage from "@/assets/teleconsultation.jpg";

const OnlineConsultation = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Video className="w-4 h-4" />
              Video Consultation
            </div>
            
            <h2 className="section-title">
              Consult with Doctors <span className="gradient-text">Online</span>
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Get expert medical advice from the comfort of your home. Our teleconsultation 
              service connects you with top doctors through secure video calls, making 
              healthcare accessible anytime, anywhere.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { icon: Clock, text: "Available 24/7" },
                { icon: Shield, text: "100% Secure & Private" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-gradient-accent hover:opacity-90 gap-2" asChild>
              <Link to="/services">
                Start Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src={teleconsultImage}
              alt="Online Doctor Consultation"
              className="w-full rounded-3xl shadow-lg"
            />
            {/* Decorative */}
            <div className="absolute -z-10 -top-4 -right-4 w-full h-full bg-accent/20 rounded-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OnlineConsultation;
