import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, LogOut, Mail, Shield, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth, type AuthUser } from "@/hooks/use-auth";

export const ProfileDropdown = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  const handleOpenChange = (newOpen: boolean) => {
    console.log('Dropdown open state changing:', newOpen);
    setOpen(newOpen);
  };

  const getInitials = (name?: string, email?: string) => {
    if (name) {
      const parts = name.split(" ");
      if (parts.length >= 2) {
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
      }
      return name.slice(0, 2).toUpperCase();
    }
    return email?.slice(0, 2).toUpperCase() || "U";
  };

  return (
    <DropdownMenu open={open} onOpenChange={handleOpenChange} modal={false}>
      <DropdownMenuTrigger asChild>
        <button 
          type="button"
          className="relative h-11 w-11 rounded-full touch-manipulation active:scale-95 transition-transform z-[60] bg-transparent hover:bg-accent flex items-center justify-center cursor-pointer p-0 m-0"
          aria-label="Open user menu"
          onClick={(e) => {
            console.log('Profile button clicked');
            e.stopPropagation();
          }}
          onTouchStart={(e) => {
            console.log('Touch start fired');
          }}
          style={{ 
            WebkitTapHighlightColor: 'transparent',
            touchAction: 'manipulation',
          }}
        >
          <Avatar className="h-10 w-10 border-2 border-secondary pointer-events-none select-none">
            <AvatarImage src={user.picture} alt={user.name || user.email} />
            <AvatarFallback className="bg-secondary text-secondary-foreground">
              {getInitials(user.name, user.email)}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className="w-[280px] sm:w-80 z-[100] bg-background border shadow-lg overflow-visible" 
        align="end"
        sideOffset={10}
        collisionPadding={10}
      >
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-3 p-2">
            <div className="flex items-center space-x-3">
              <Avatar className="h-12 w-12 border-2 border-secondary">
                <AvatarImage src={user.picture} alt={user.name || user.email} />
                <AvatarFallback className="bg-secondary text-secondary-foreground text-lg">
                  {getInitials(user.name, user.email)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {user.name || "User"}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
              </div>
            </div>
            {user.provider && (
              <Badge variant="outline" className="w-fit text-xs">
                <Shield className="h-3 w-3 mr-1" />
                {user.provider === 'google' ? 'Google Account' : 'Local Account'}
              </Badge>
            )}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="py-1">
        <DropdownMenuItem asChild>
          <Link to="/my-bookings" className="cursor-pointer py-3 touch-manipulation">
            <User className="mr-3 h-5 w-5" />
            <span className="text-base">My Bookings</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/services" className="cursor-pointer py-3 touch-manipulation">
            <User className="mr-3 h-5 w-5" />
            <span className="text-base">Book a Service</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/contact" className="cursor-pointer py-3 touch-manipulation">
            <Mail className="mr-3 h-5 w-5" />
            <span className="text-base">Contact Support</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/referral" className="cursor-pointer py-3 touch-manipulation">
            <Gift className="mr-3 h-5 w-5" />
            <span className="flex items-center gap-2 text-base">
              Refer & Earn
              <Badge variant="secondary" className="text-xs">New</Badge>
            </span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleLogout}
          className="cursor-pointer py-3 touch-manipulation text-destructive focus:text-destructive"
        >
          <LogOut className="mr-3 h-5 w-5" />
          <span className="text-base">Logout</span>
        </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileDropdown;

