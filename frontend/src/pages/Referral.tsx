import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Gift, Copy, Share2, Users, Sparkles, TrendingUp, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const Referral = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  // Generate referral code from user ID (you can customize this)
  const referralCode = user?.id ? `PEST${user.id.substring(0, 8).toUpperCase()}` : "PEST00000000";
  const referralLink = `${window.location.origin}/signup?ref=${referralCode}`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    toast({
      title: "Copied!",
      description: "Referral code copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast({
      title: "Link Copied!",
      description: "Share this link with your friends",
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "PestnFix - Get 20% Off!",
          text: `Join PestnFix using my referral code and get 20% off on your first service!`,
          url: referralLink,
        });
      } catch (err) {
        // User cancelled share
      }
    } else {
      handleCopyLink();
    }
  };

  const benefits = [
    {
      icon: Gift,
      title: "₹500 for You",
      description: "Get ₹500 credit for every successful referral",
    },
    {
      icon: Sparkles,
      title: "20% Off for Friends",
      description: "Your friends get 20% off their first service",
    },
    {
      icon: TrendingUp,
      title: "Unlimited Referrals",
      description: "No limit on how many friends you can refer",
    },
    {
      icon: Users,
      title: "Build Your Network",
      description: "Help friends discover quality home services",
    },
  ];

  const howItWorks = [
    "Share your unique referral code or link with friends",
    "Your friend signs up and books their first service",
    "They get 20% off and you get ₹500 credit",
    "Use your credits on any future service!",
  ];

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-secondary/5 via-white to-secondary/5">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Gift className="h-4 w-4" />
            Referral Program
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Refer Friends, Earn Rewards
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Share the love and earn ₹500 for every friend who books a service. Everyone wins! 🎉
          </p>
        </div>

        {/* Your Referral Card */}
        <Card className="p-8 mb-8 shadow-hover animate-fade-in border-secondary/20">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Your Referral Code</h2>
            <p className="text-muted-foreground">Share this code with your friends</p>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            {/* Referral Code */}
            <div className="flex gap-2">
              <Input
                value={referralCode}
                readOnly
                className="text-center text-2xl font-bold bg-secondary/5 border-secondary/20"
              />
              <Button onClick={handleCopyCode} variant="secondary" size="lg">
                {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
              </Button>
            </div>

            {/* Referral Link */}
            <div className="flex gap-2">
              <Input
                value={referralLink}
                readOnly
                className="bg-muted/50 text-sm"
              />
              <Button onClick={handleCopyLink} variant="outline">
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
            </div>

            {/* Share Button */}
            <Button onClick={handleShare} className="w-full" size="lg" variant="secondary">
              <Share2 className="h-5 w-5 mr-2" />
              Share with Friends
            </Button>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mt-8 pt-8 border-t">
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary">0</div>
              <div className="text-sm text-muted-foreground">Friends Referred</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary">₹0</div>
              <div className="text-sm text-muted-foreground">Total Earned</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary">₹0</div>
              <div className="text-sm text-muted-foreground">Available Balance</div>
            </div>
          </div>
        </Card>

        {/* Benefits */}
        <div className="mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold text-center mb-8">Why Refer?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-hover transition-shadow">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 text-secondary mb-4">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <Card className="p-8 mb-12 animate-fade-in bg-gradient-to-br from-secondary/5 to-primary/5">
          <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {howItWorks.map((step, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary text-white flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-lg">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Share Options */}
        <Card className="p-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-center mb-6">Share on Social Media</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant="outline"
              onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`Join PestnFix using my code ${referralCode} and get 20% off! ${referralLink}`)}`)}
              className="gap-2"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`)}
              className="gap-2"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Join PestnFix using my code ${referralCode} and get 20% off!`)}&url=${encodeURIComponent(referralLink)}`)}
              className="gap-2"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
              Twitter
            </Button>
          </div>
        </Card>

        {/* Terms */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Terms & Conditions: Referral rewards are subject to successful service completion. Credits expire after 1 year.</p>
        </div>
      </div>
    </div>
  );
};

export default Referral;

