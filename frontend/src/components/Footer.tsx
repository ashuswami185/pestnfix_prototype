import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Apple, Download } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="text-2xl font-extrabold tracking-tight text-black">PestnFix</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted partner in pest control, waterproofing, and essential maintenance services.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:text-secondary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-muted-foreground hover:text-secondary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-secondary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-secondary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Services</h3>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">Pest Control</li>
              <li className="text-sm text-muted-foreground">Waterproofing</li>
              <li className="text-sm text-muted-foreground">Sanitization</li>
              <li className="text-sm text-muted-foreground">Commercial Cleaning</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-foreground">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+91 8003032800</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>infopestnfix.com</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Apex Mall, Lal kothi, Jaipur</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} PestnFix. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {import.meta.env.VITE_IOS_APP_URL && (
              <a href={import.meta.env.VITE_IOS_APP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-3 py-2 rounded-md border border-border hover:bg-muted/50 text-sm">
                <Apple className="h-4 w-4 mr-2" />
                Download on iOS
              </a>
            )}
            {import.meta.env.VITE_ANDROID_APK_URL && (
              <a href={import.meta.env.VITE_ANDROID_APK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-3 py-2 rounded-md border border-border hover:bg-muted/50 text-sm">
                <Download className="h-4 w-4 mr-2" />
                Download APK
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
