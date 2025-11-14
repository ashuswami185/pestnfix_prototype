import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AuthApi } from "@/lib/api";
import { saveAuth } from "@/hooks/use-auth";
import { GoogleLogin, CredentialResponse } from '@react-oauth/google';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      toast({
        title: "Required Fields",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }
    try {
      const res = await AuthApi.signup({ 
        email: formData.email, 
        password: formData.password,
        name: formData.name 
      });
      saveAuth(res.user, res.token);
      toast({
        title: "Account Created!",
        description: "Welcome to PestnFix!",
      });
      navigate("/");
    } catch (err: any) {
      toast({
        title: "Signup Failed",
        description: err?.message || "Please try again later.",
        variant: "destructive",
      });
    }
  };

  const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    try {
      if (!credentialResponse.credential) {
        throw new Error("No credential received");
      }
      const res = await AuthApi.googleAuth({ credential: credentialResponse.credential });
      saveAuth(res.user, res.token);
      toast({
        title: "Account Created!",
        description: "Welcome to PestnFix!",
      });
      navigate("/");
    } catch (err: any) {
      toast({
        title: "Google Sign Up Failed",
        description: err?.message || "Please try again later.",
        variant: "destructive",
      });
    }
  };

  const handleGoogleError = () => {
    toast({
      title: "Google Sign Up Failed",
      description: "Could not connect to Google. Please try again.",
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 gradient-hero">
      <div className="w-full max-w-md">
        <div className="backdrop-blur-lg bg-background/80 rounded-2xl shadow-hover p-8 border border-border/50 animate-fade-in">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center space-x-2">
              <Shield className="h-10 w-10 text-secondary" />
              <span className="text-3xl font-bold text-secondary">PestnFix</span>
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold mb-2">Create Account</h1>
            <p className="text-muted-foreground">Join PestnFix today</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="John Doe"
                className="bg-background"
              />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
                className="bg-background"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="bg-background"
              />
            </div>
            <div>
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="••••••••"
                className="bg-background"
              />
            </div>
            <div className="text-xs text-muted-foreground">
              By signing up, you agree to our{" "}
              <a href="#" className="text-secondary hover:underline">Terms of Service</a>
              {" "}and{" "}
              <a href="#" className="text-secondary hover:underline">Privacy Policy</a>
            </div>
            <Button type="submit" variant="secondary" className="w-full">
              Create Account
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-background/80 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          {/* Google Sign In */}
          <div className="flex justify-center mb-6">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              useOneTap
              size="large"
              width="100%"
            />
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="text-secondary font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
