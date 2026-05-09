import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, ChevronDown, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Doctors", path: "/doctors" },
  { name: "Appointments", path: "/appointments" },
  { name: "Services", path: "/services" },
  { name: "About Us", path: "/about" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [user, setUser] = useState<{ email: string } | null>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  // Load user from localStorage (AFTER LOGIN PAGE)
 useEffect(() => {
  // Load user from localStorage
  const storedUser = localStorage.getItem("user");
  if (storedUser) setUser(JSON.parse(storedUser));

  // Listen for login event
  const handleUserLogin = (e: any) => setUser(e.detail);
  window.addEventListener("userLogin", handleUserLogin);

  return () => window.removeEventListener("userLogin", handleUserLogin);
}, []);


  // LOGIN — redirect to login page
  const handleLogin = () => {
    navigate("/login");
  };

  // LOGOUT
const handleLogout = () => {
  localStorage.removeItem("user");
  setUser(null); // This updates the UI immediately
};


  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">M</span>
            </div>
            <span className="font-heading font-bold text-xl text-foreground">
              Medi<span className="text-primary">Care</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive(item.path)
                    ? "text-primary bg-primary-light"
                    : "text-foreground hover:text-primary hover:bg-primary-light/50"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* DESKTOP USER SECTION */}
<div className="hidden lg:flex items-end gap-3 pl-5">
  {user ? (
    <>
      {/* Clickable username */}
      <Link
        to="/account"
        className="px-3 py-2 font-medium text-foreground hover:underline"
      >
        {user.name}
      </Link>

      <Button
        variant="destructive"
        onClick={handleLogout}
        className="flex items-center gap-2"
      >
        <LogOut className="w-4 h-4" />
        Logout
      </Button>
    </>
  ) : (
    <>
      <Button asChild>
        <Link to="/login">Signin</Link>
      </Button>
      <Button className="bg-gradient-primary" asChild>
        <Link to="/signup">Sign Up</Link>
      </Button>
    </>
  )}
</div>





          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-secondary"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-slide-up">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                    isActive(item.path)
                      ? "text-primary bg-primary-light"
                      : "text-foreground hover:text-primary hover:bg-primary-light/50"
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              {/* BOTTOM USER PANEL */}
              <div className="mt-6 pt-4 border-t border-border">
                {user ? (
                  <div className="flex flex-col gap-2">
                    <div className="px-4 font-medium text-foreground">
                      Signed in as <span className="font-bold">{user.name}</span>
                    </div>

                    <Link
                      to="/account"
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-3 rounded-lg hover:bg-primary-light"
                    >
                      My Profile
                    </Link>

                    <Link
                      to="/account/appointments"
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-3 rounded-lg hover:bg-primary-light"
                    >
                      My Appointments
                    </Link>

                    <Button
                      variant="destructive"
                      className="mx-4"
                      onClick={handleLogout}
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2 mt-2">
                    <Button className="flex-1" onClick={handleLogin}>
                      signin
                    </Button>
                    <Button className="flex-1 bg-gradient-primary" asChild>
                      <Link to="/signup">Sign Up</Link>
                    </Button>
                  </div>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
