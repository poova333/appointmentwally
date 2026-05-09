import { Quote } from "lucide-react";
import doctorStoryImage from "@/assets/doctor-story.jpg";

const DoctorStory = () => {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative">
            <img
              src={doctorStoryImage}
              alt="Dr. Robert Williams"
              className="w-full max-w-md mx-auto rounded-3xl shadow-lg"
            />
            {/* Experience Badge */}
            <div className="absolute bottom-6 left-6 bg-gradient-primary text-primary-foreground rounded-2xl p-4 shadow-lg">
              <div className="text-3xl font-bold">25+</div>
              <div className="text-sm">Years Experience</div>
            </div>
          </div>

          {/* Right Content */}
          <div>
            <Quote className="w-16 h-16 text-primary/20 mb-6" />
            
            <h2 className="section-title mb-6">
              A Message from Our <span className="gradient-text">Chief Doctor</span>
            </h2>
            
            <blockquote className="text-lg text-muted-foreground mb-6 leading-relaxed italic">
              "Medicine is not just about treating diseases; it's about caring for people. 
              At MediCare, we believe that every patient deserves compassionate care, 
              cutting-edge treatment, and a healthcare experience that puts their needs first.
            </blockquote>
            
            <blockquote className="text-lg text-muted-foreground mb-8 leading-relaxed italic">
              Our journey started 25 years ago with a simple mission: to make quality 
              healthcare accessible to everyone. Today, we continue to uphold that promise, 
              combining advanced medical technology with the human touch that makes all the difference."
            </blockquote>
            
            <div className="flex items-center gap-4">
              <div>
                <h4 className="font-heading font-semibold text-xl">Dr. Robert Williams</h4>
                <p className="text-primary font-medium">Chief Medical Officer</p>
                <p className="text-sm text-muted-foreground">MD, PhD - Internal Medicine</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorStory;
