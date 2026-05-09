import { Star, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Jennifer Martinez",
    role: "Patient",
    content: "The care I received at MediCare was exceptional. Dr. Johnson took the time to explain everything and made me feel comfortable throughout my treatment.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    name: "Robert Thompson",
    role: "Patient",
    content: "Booking an appointment was so easy! The online system is user-friendly, and I got to see my doctor within 24 hours. Highly recommend their services.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    name: "Amanda Chen",
    role: "Patient",
    content: "The teleconsultation feature is a game-changer! I could consult with a specialist from home, which was perfect for my busy schedule.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="section-title">What Our Patients Say</h2>
          <p className="section-subtitle mx-auto">
            Hear from the people who trust us with their healthcare needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.id}
              className={`card-hover p-6 lg:p-8 ${
                i === activeIndex ? "ring-2 ring-primary" : ""
              }`}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <Quote className="w-10 h-10 text-primary/20 mb-4" />
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-warning fill-warning" />
                ))}
              </div>
              
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-heading font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
