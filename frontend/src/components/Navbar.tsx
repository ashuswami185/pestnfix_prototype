import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, Calendar, Mail, Gift, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import ProfileDropdown from "@/components/ProfileDropdown";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleMobileLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center transition-transform hover:scale-105">
            <span className="text-2xl font-extrabold tracking-tight text-black">PestnFix</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-secondary ${
                  location.pathname === link.path
                    ? "text-secondary"
                    : "text-foreground/70"
                }`}
              >
                {link.name}
              </Link>
            ))}
            {user ? (
              <ProfileDropdown />
            ) : (
              <Link to="/login">
                <Button variant="outline" size="sm">Login</Button>
              </Link>
            )}
            <Link to="/services">
              <Button variant="secondary" size="sm">Book Now</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 text-sm font-medium transition-colors hover:text-secondary ${
                    location.pathname === link.path
                      ? "text-secondary"
                      : "text-foreground/70"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-2">
                {user ? (
                  <>
                    <div className="px-3 py-2 border-b border-border">
                      <p className="text-sm font-medium">{user.name || "User"}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <Link to="/my-bookings" onClick={() => setIsOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start py-6">
                        <User className="mr-3 h-5 w-5" />
                        <span className="text-base">My Bookings</span>
                      </Button>
                    </Link>
                    <Link to="/services" onClick={() => setIsOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start py-6">
                        <Calendar className="mr-3 h-5 w-5" />
                        <span className="text-base">Book a Service</span>
                      </Button>
                    </Link>
                    <Link to="/contact" onClick={() => setIsOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start py-6">
                        <Mail className="mr-3 h-5 w-5" />
                        <span className="text-base">Contact Support</span>
                      </Button>
                    </Link>
                    <Link to="/referral" onClick={() => setIsOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start py-6">
                        <Gift className="mr-3 h-5 w-5" />
                        <span className="text-base flex items-center gap-2">
                          Refer & Earn
                          <Badge variant="secondary" className="text-xs">New</Badge>
                        </span>
                      </Button>
                    </Link>
                    <div className="pt-2 border-t border-border">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-start py-6 text-destructive hover:text-destructive" 
                        onClick={handleMobileLogout}
                      >
                        <LogOut className="mr-3 h-5 w-5" />
                        <span className="text-base">Logout</span>
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full">Login</Button>
                    </Link>
                    <Link to="/services" onClick={() => setIsOpen(false)}>
                      <Button variant="secondary" className="w-full">Book Now</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
