import { useParams, useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const inputStyle =
  "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary";

const BookService = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const serviceTitle = serviceId ? serviceId.replace("-", " ") : "";

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const newBooking = {
      id: Date.now(),
      patientName: formData.get("patientName"),
      service: serviceTitle,
      date: formData.get("date"),
      time: formData.get("time") || "N/A",
      type: serviceId === "teleconsultation" ? "Video Call" : "In-Clinic",
      location:
        serviceId === "teleconsultation"
          ? "Online"
          : formData.get("location") || "Medical Center",
      status: "Confirmed",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS8vZlK4hK-RdXfn_lYcrOv1OcU36-Z82oFg&s",
    };

    const existing =
      JSON.parse(localStorage.getItem("appointments")) || [];

    localStorage.setItem(
      "appointments",
      JSON.stringify([newBooking, ...existing])
    );

    toast({
      title: "Booking Confirmed 🎉",
      description: `Your ${serviceTitle} appointment is confirmed.`,
    });

    setTimeout(() => navigate("/appointments"), 1200);
  };

  const renderFormFields = () => {
    switch (serviceId) {
      case "teleconsultation":
        return (
          <>
            <input name="patientName" className={inputStyle} placeholder="Patient Name" required />
            <input name="email" type="email" className={inputStyle} placeholder="Email" required />
            <input name="date" type="date" className={inputStyle} required />
          </>
        );

      case "in-clinic":
        return (
          <>
            <input name="patientName" className={inputStyle} placeholder="Patient Name" required />
            <input name="location" className={inputStyle} placeholder="Clinic Location" required />
            <input name="date" type="date" className={inputStyle} required />
            <input name="time" type="time" className={inputStyle} required />
          </>
        );

      case "lab-tests":
        return (
          <>
            <input name="patientName" className={inputStyle} placeholder="Patient Name" required />
            <input name="location" className={inputStyle} placeholder="Home Address" required />
            <input name="date" type="date" className={inputStyle} required />
          </>
        );

      case "health-packages":
        return (
          <>
            <input name="patientName" className={inputStyle} placeholder="Patient Name" required />
            <select name="package" className={inputStyle} required>
              <option value="">Select Package</option>
              <option>Basic</option>
              <option>Comprehensive</option>
              <option>Executive</option>
            </select>
            <input name="date" type="date" className={inputStyle} required />
          </>
        );

      default:
        return <p className="text-red-500">Invalid service</p>;
    }
  };

  return (
    <Layout>
      <section className="py-16">
        <div className="container-custom max-w-xl bg-card p-8 rounded-2xl shadow">
          <h1 className="text-3xl font-bold capitalize mb-4">
            Book {serviceTitle}
          </h1>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {renderFormFields()}

            <textarea
              name="notes"
              className={`${inputStyle} min-h-[100px]`}
              placeholder="Additional Notes (optional)"
            />

            <Button type="submit" className="w-full bg-gradient-primary">
              Confirm Booking
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default BookService;
