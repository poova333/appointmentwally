import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { 
  User, 
  FileText, 
  Calendar, 
  Heart, 
  CreditCard, 
  Receipt, 
  Bell, 
  MessageCircle, 
  Video, 
  Activity, 
  Shield, 
  LogOut,
  ChevronRight,
  Edit,
  Upload
} from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";

const menuItems = [
  {
    title: "Profile Management",
    icon: User,
    description: "Edit name, email, phone, address",
    link: "/account/profile",
  },
  {
    title: "Medical Records",
    icon: FileText,
    description: "View reports, prescriptions, health history",
    link: "/account/records",
  },
  {
    title: "Appointment Management",
    icon: Calendar,
    description: "View, cancel, reschedule appointments",
    link: "/apppointments",
  },
  {
    title: "Favorite Doctors",
    icon: Heart,
    description: "View your saved favorite doctors",
    link: "/account/favorites",
  },
  {
    title: "Payment Methods",
    icon: CreditCard,
    description: "Manage cards, wallets, UPI",
    link: "/account/payments",
  },
  {
    title: "Billing History",
    icon: Receipt,
    description: "View payments, download invoices",
    link: "/account/billing",
  },
  {
    title: "Notifications",
    icon: Bell,
    description: "Manage alerts and reminders",
    link: "/account/notifications",
  },
  {
    title: "Chat Support",
    icon: MessageCircle,
    description: "Chat with support, raise tickets",
    link: "/account/support",
  },
  {
    title: "Video Consultation History",
    icon: Video,
    description: "View past video consultations",
    link: "/account/consultations",
  },
  {
    title: "Health Tracking",
    icon: Activity,
    description: "Track weight, BP, sugar levels",
    link: "/account/health",
  },
  {
    title: "Security Settings",
    icon: Shield,
    description: "Password, 2FA, manage devices",
    link: "/account/security",
  },
];

const Account = () => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Load real user data from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login"; // redirect after logout
  };

  if (!user) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-lg text-muted-foreground">Please login to access your account.</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="bg-gradient-hero py-8">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar - User Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-2xl p-6 shadow-sm sticky top-24">
                <div className="text-center mb-6">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    {user.avatar ? (
                      <AvatarImage src={user.avatar} />
                    ) : (
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    )}
                  </Avatar>
                  <h2 className="font-heading font-semibold text-xl">{user.name}</h2>
                  <p className="text-muted-foreground text-sm">{user.email}</p>
                  <Button variant="outline" size="sm" className="mt-4 gap-2" asChild>
                    <Link to="/account/profile">
                      <Edit className="w-4 h-4" />
                      Edit Profile
                    </Link>
                  </Button>
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-muted-foreground">Member Since</span>
                    <span className="text-sm font-medium">{user.memberSince || "N/A"}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-muted-foreground">Appointments</span>
                    <span className="text-sm font-medium">{user.appointments?.length || 0}</span>
                  </div>
                </div>

                <Button 
                  variant="ghost" 
                  className="w-full mt-4 text-destructive hover:text-destructive hover:bg-destructive/10 gap-2"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Quick Actions */}
              <div className="bg-card rounded-2xl p-6 shadow-sm">
                <h3 className="font-heading font-semibold text-lg mb-4">Quick Actions</h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  <Button className="bg-gradient-primary hover:opacity-90 h-auto py-4 flex-col gap-2" asChild>
                    <Link to="/doctorappointment">
                      <Calendar className="w-6 h-6" />
                      <span>Book Appointment</span>
                    </Link>
                  </Button>
                  <Button variant="outline" className="h-auto py-4 flex-col gap-2" asChild>
                    <Link to="/account/records">
                      <Upload className="w-6 h-6" />
                      <span>Upload Records</span>
                    </Link>
                  </Button>
                  <Button variant="outline" className="h-auto py-4 flex-col gap-2" asChild>
                    <Link to="/services">
                      <Video className="w-6 h-6" />
                      <span>Video Consult</span>
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Menu Items */}
              <div className="bg-card rounded-2xl shadow-sm overflow-hidden">
                <div className="p-6 border-b">
                  <h3 className="font-heading font-semibold text-lg">Account Settings</h3>
                </div>
                <div className="divide-y">
                  {menuItems.map((item, i) => (
                    <Link
                      key={i}
                      to={item.link}
                      className="flex items-center gap-4 p-4 hover:bg-secondary transition-colors"
                    >
                      <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Notification Preferences */}
              <div className="bg-card rounded-2xl p-6 shadow-sm">
                <h3 className="font-heading font-semibold text-lg mb-4">Notification Preferences</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Email Notifications</p>
                      <p className="text-sm text-muted-foreground">Receive appointment reminders via email</p>
                    </div>
                    <Switch defaultChecked={user.notifications?.email} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">SMS Notifications</p>
                      <p className="text-sm text-muted-foreground">Receive appointment reminders via SMS</p>
                    </div>
                    <Switch defaultChecked={user.notifications?.sms} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Health Package Updates</p>
                      <p className="text-sm text-muted-foreground">Get notified about new health packages</p>
                    </div>
                    <Switch defaultChecked={user.notifications?.packages} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Account;
