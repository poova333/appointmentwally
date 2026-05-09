import { Target, Eye, Users, MapPin, Phone, Mail, Clock } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import hospitalImage from "@/assets/hospital-building.jpg";

const teamMembers = [
  {
    name: "Dr. Robert Williams",
    role: "Chief Medical Officer",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop",
  },
  {
    name: "Dr. Sarah Johnson",
    role: "Head of Cardiology",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop",
  },
  {
    name: "Dr. Michael Chen",
    role: "Head of Neurology",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop",
  },
  {
    name: "Dr. Emily Williams",
    role: "Head of Pediatrics",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-hero py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            About <span className="gradient-text">MediCare</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Committed to providing exceptional healthcare with compassion and excellence for over 25 years.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Founded in 1999, MediCare has grown from a small clinic to a comprehensive 
                healthcare network serving millions of patients. Our journey has been marked 
                by a commitment to innovation, patient-centered care, and medical excellence.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Today, we operate 10 medical centers across the region, employing over 500 
                healthcare professionals including doctors, nurses, and support staff. Our 
                facilities are equipped with the latest medical technology to ensure accurate 
                diagnoses and effective treatments.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe that quality healthcare should be accessible to everyone. That's why 
                we've introduced teleconsultation services, making it easier for patients to 
                connect with doctors from the comfort of their homes.
              </p>
            </div>
            <div className="relative">
              <img
                src={hospitalImage}
                alt="MediCare Hospital"
                className="rounded-3xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card-hover p-8">
              <div className="w-14 h-14 bg-primary-light rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide accessible, high-quality healthcare services that improve the lives 
                of our patients and communities. We are dedicated to combining medical excellence 
                with compassionate care, leveraging technology to make healthcare more convenient 
                and effective.
              </p>
            </div>
            <div className="card-hover p-8">
              <div className="w-14 h-14 bg-primary-light rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the leading healthcare provider known for excellence, innovation, and 
                patient-centered care. We envision a future where everyone has access to 
                world-class healthcare, regardless of their location or circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-16 bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Leadership Team</h2>
            <p className="section-subtitle mx-auto">
              Meet the experienced professionals leading our mission to transform healthcare.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <div key={i} className="card-hover p-6 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
                />
                <h3 className="font-heading font-semibold text-lg">{member.name}</h3>
                <p className="text-primary text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-secondary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="section-title mb-6">Get in Touch</h2>
              <p className="text-muted-foreground mb-8">
                Have questions? We'd love to hear from you. Send us a message and we'll 
                respond as soon as possible.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Address</h4>
                    <p className="text-muted-foreground">123 Healthcare Avenue, Medical District, City - 100001</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Phone</h4>
                    <p className="text-muted-foreground">+1 (800) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Email</h4>
                    <p className="text-muted-foreground">contact@medicare.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Working Hours</h4>
                    <p className="text-muted-foreground">24/7 Emergency | Mon-Sat: 8AM-8PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-sm">
              <h3 className="font-heading font-semibold text-xl mb-6">Send us a Message</h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input placeholder="Your Name" />
                  <Input placeholder="Your Email" type="email" />
                </div>
                <Input placeholder="Subject" />
                <Textarea placeholder="Your Message" rows={4} />
                <Button className="w-full bg-gradient-primary hover:opacity-90">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
