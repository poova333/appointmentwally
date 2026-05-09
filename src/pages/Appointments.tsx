import { useEffect, useState } from "react";
import { Calendar, Clock, Video, MapPin } from "lucide-react";
import Layout from "@/components/layout/Layout";

const AppointmentCard = ({ appointment }) => (
  <div className="card-hover p-5">
    <div className="flex gap-4">
      <img
        src={appointment.image}
        alt="Doctor"
        className="w-16 h-16 rounded-xl"
      />

      <div className="flex-1">
        <h3 className="font-semibold">{appointment.patientName}</h3>
        <p className="text-primary text-sm capitalize">
          {appointment.service}
        </p>

        <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {appointment.date}
          </span>

          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {appointment.time}
          </span>

          <span className="flex items-center gap-1">
            {appointment.type === "Video Call" ? (
              <Video className="w-4 h-4" />
            ) : (
              <MapPin className="w-4 h-4" />
            )}
            {appointment.location}
          </span>
        </div>

        <span className="inline-block mt-3 text-xs px-3 py-1 rounded-full bg-success/10 text-success">
          {appointment.status}
        </span>
      </div>
    </div>
  </div>
);

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const stored =
      JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(stored);
  }, []);

  return (
    <Layout>
      <section className="py-16">
        <div className="container-custom">
          <h1 className="text-3xl font-bold mb-6">My Appointments</h1>

          {appointments.length > 0 ? (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">
              No appointments booked yet.
            </p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Appointments;
