import { useLocation, useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  Star,
  MapPin,
  Award,
  CreditCard,
  Wallet,
} from "lucide-react";

const DoctorAppointment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get appointment details passed from BookAppointment
  const { appointment } = location.state || {};

  if (!appointment) {
    return (
      <Layout>
        <div className="p-10 text-center text-red-500 font-semibold">
          No appointment details found.
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-gradient-hero min-h-screen py-8">
        <div className="container-custom">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-6"
          >
            Back
          </Button>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Details */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-card rounded-2xl p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-4">
                  Appointment Confirmed
                </h2>

                <div className="bg-secondary p-4 rounded-xl mb-6">
                  <h3 className="font-medium mb-3">Booking Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Doctor</span>
                      <span>{appointment.doctorName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Specialty</span>
                      <span>{appointment.specialty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Date</span>
                      <span>{appointment.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time</span>
                      <span>{appointment.time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Patient</span>
                      <span>{appointment.patientName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Email</span>
                      <span>{appointment.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Phone</span>
                      <span>{appointment.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Payment Method</span>
                      <span className="capitalize">{appointment.paymentMethod}</span>
                    </div>

                    <div className="flex justify-between border-t pt-2 mt-2 font-bold">
                      <span>Total Fee</span>
                      <span>${appointment.fee}</span>
                    </div>
                  </div>
                </div>

                <Button
                  className="bg-gradient-primary hover:opacity-90 w-full"
                  onClick={() => navigate("/account/appointments")}
                >
                  Go to My Appointments
                </Button>
              </div>
            </div>

            {/* Doctor Sidebar */}
            <div>
              <div className="bg-card rounded-2xl p-6 shadow-sm sticky top-24">
                <h3 className="font-semibold mb-4">Doctor Info</h3>
                <div className="flex gap-4 mb-4">
                  <img
                    src={appointment.doctorImage || "https://via.placeholder.com/80"}
                    alt={appointment.doctorName}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{appointment.doctorName}</h4>
                    <p className="text-primary text-sm">{appointment.specialty}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <Star className="w-4 h-4 text-warning fill-warning" />
                      {appointment.rating || 0} ({appointment.reviews || 0})
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  {appointment.experience && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Award className="w-4 h-4" />
                      {appointment.experience}
                    </div>
                  )}
                  {appointment.location && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {appointment.location}
                    </div>
                  )}
                </div>

                <div className="mt-4 border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Consultation Fee</span>
                    <span className="text-xl font-bold">${appointment.fee}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DoctorAppointment;
