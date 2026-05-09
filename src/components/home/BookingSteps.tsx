import { UserSearch, Calendar, CreditCard, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: UserSearch,
    step: "01",
    title: "Search Doctor",
    description: "Find the right doctor based on specialty, location, and availability",
  },
  {
    icon: Calendar,
    step: "02",
    title: "Choose Time Slot",
    description: "Select a convenient date and time for your appointment",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Confirm & Pay",
    description: "Complete your booking with secure online payment",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Get Confirmation",
    description: "Receive instant confirmation and appointment details",
  },
];

const BookingSteps = () => {
  return (
    <section className="py-16 lg:py-24 bg-gradient-primary text-primary-foreground">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            How to Book an Appointment
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Book your appointment in just 4 simple steps and get the care you deserve.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, i) => (
            <div key={i} className="relative text-center group">
              {/* Connector Line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-primary-foreground/20" />
              )}
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-primary-foreground/10 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary-foreground/20 transition-colors">
                  <item.icon className="w-8 h-8" />
                </div>
                <span className="text-sm font-medium text-primary-foreground/60 mb-2 block">
                  Step {item.step}
                </span>
                <h3 className="font-heading font-semibold text-xl mb-2">{item.title}</h3>
                <p className="text-primary-foreground/70 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookingSteps;
