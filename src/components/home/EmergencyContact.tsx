import { Phone, Ambulance, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const EmergencyContact = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-accent text-accent-foreground">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            24/7 Emergency Services
          </h2>
          <p className="text-accent-foreground/80 mb-10 max-w-2xl mx-auto">
            Medical emergencies can happen anytime. Our emergency team is available 
            round the clock to provide immediate assistance.
          </p>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-accent-foreground/10 backdrop-blur rounded-2xl p-6 hover:bg-accent-foreground/20 transition-colors">
              <div className="w-14 h-14 bg-accent-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-2">Emergency Hotline</h3>
              <p className="text-2xl font-bold mb-3">1-800-MEDICARE</p>
              <Button variant="secondary" className="w-full">
                Call Now
              </Button>
            </div>

            <div className="bg-accent-foreground/10 backdrop-blur rounded-2xl p-6 hover:bg-accent-foreground/20 transition-colors">
              <div className="w-14 h-14 bg-accent-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Ambulance className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-2">Ambulance Service</h3>
              <p className="text-accent-foreground/80 mb-3">Quick response in 10-15 mins</p>
              <Button variant="secondary" className="w-full">
                Request Ambulance
              </Button>
            </div>

            <div className="bg-accent-foreground/10 backdrop-blur rounded-2xl p-6 hover:bg-accent-foreground/20 transition-colors">
              <div className="w-14 h-14 bg-accent-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-7 h-7" />
              </div>
              <h3 className="font-heading font-semibold text-xl mb-2">24/7 Support</h3>
              <p className="text-accent-foreground/80 mb-3">Chat with our medical team</p>
              <Button variant="secondary" className="w-full">
                Start Chat
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencyContact;
