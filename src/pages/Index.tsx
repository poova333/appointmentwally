import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PopularSpecialties from "@/components/home/PopularSpecialties";
import TopDoctors from "@/components/home/TopDoctors";
import BookingSteps from "@/components/home/BookingSteps";
import AboutHospital from "@/components/home/AboutHospital";
import OnlineConsultation from "@/components/home/OnlineConsultation";
import Testimonials from "@/components/home/Testimonials";
import HealthBlogs from "@/components/home/HealthBlogs";
import DoctorStory from "@/components/home/DoctorStory";
import EmergencyContact from "@/components/home/EmergencyContact";
import DiseaseControl from "@/components/home/DiseaseControl";

const Index = () => {
  return (
    <Layout>
      {/* 1. Hero Section */}
      <HeroSection />
      
      {/* 2. Why Choose Us Section */}
      <WhyChooseUs />
      
      {/* 3. Popular Specialties */}
      <PopularSpecialties />
      
      {/* 4. Top Rated Doctors */}
      <TopDoctors />
      
      {/* 5. Booking Steps */}
      <BookingSteps />
      
      {/* 6. About Hospital */}
      <AboutHospital />
      
      {/* 7. Online Consultation Banner */}
      <OnlineConsultation />
      
      {/* 8. Patient Testimonials */}
      <Testimonials />
      
      {/* 9. Health Blogs */}
      <HealthBlogs />
      
      {/* 10. Doctor Story */}
      <DoctorStory />
      
      {/* 11. Emergency Contact */}
      <EmergencyContact />
      
      {/* 12. Disease Control */}
      <DiseaseControl />
    </Layout>
  );
};

export default Index;
