import { Gift, Share2, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const ReferralBanner = () => {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'PestnFix - Get ₹500 Off!',
        text: 'Join me on PestnFix and get ₹500 off your first service! Professional pest control and home services.',
        url: window.location.origin
      }).catch(() => {
        // Fallback if share fails
        handleCopyLink();
      });
    } else {
      handleCopyLink();
    }
  };

  const handleCopyLink = () => {
    const referralLink = `${window.location.origin}?ref=user123`; // Replace with actual user ref
    navigator.clipboard.writeText(referralLink);
    alert('Referral link copied to clipboard!');
  };

  return (
    <section className="py-16 bg-gradient-to-r from-purple-50 via-pink-50 to-purple-50">
      <div className="container mx-auto px-4">
        <Card className="overflow-hidden shadow-2xl max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left Side - Offer */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white p-8 md:p-12 flex flex-col justify-center">
              <Gift className="h-16 w-16 mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Refer & Earn ₹500
              </h2>
              <p className="text-lg mb-6 text-white/90">
                Share PestnFix with friends and both get ₹500 off!
              </p>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">1</span>
                </div>
                <p>Share your referral link</p>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">2</span>
                </div>
                <p>Friend books a service</p>
              </div>
              <div className="flex items-center gap-2 text-sm mt-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-bold">3</span>
                </div>
                <p>Both get ₹500 off!</p>
              </div>
            </div>

            {/* Right Side - Action */}
            <div className="bg-white p-8 md:p-12 flex flex-col justify-center">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-4">
                  <IndianRupee className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Start Earning Today!</h3>
                <p className="text-muted-foreground">
                  Unlimited referrals = Unlimited earnings
                </p>
              </div>

              <Button
                onClick={handleShare}
                size="lg"
                variant="secondary"
                className="w-full mb-3"
              >
                <Share2 className="mr-2 h-5 w-5" />
                Share Now
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                *₹500 credit applied on next booking. Valid for 90 days.
              </p>

              <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-sm font-semibold text-yellow-900 mb-1">💡 Pro Tip:</p>
                <p className="text-xs text-yellow-800">
                  Share in your housing society WhatsApp groups for maximum reach!
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ReferralBanner;

