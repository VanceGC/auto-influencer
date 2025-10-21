import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { Sparkles, Calendar, Share2, DollarSign } from "lucide-react";
import { useLocation } from "wouter";

export default function Home() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="border-b border-white/20 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {APP_LOGO && (
              <img src={APP_LOGO} alt={APP_TITLE} className="h-10 w-10" />
            )}
            <span className="font-bold text-2xl bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {APP_TITLE}
            </span>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={() => setLocation("/pricing")}
              variant="outline"
            >
              <DollarSign className="h-4 w-4 mr-2" />
              Pricing
            </Button>
            {user ? (
              <Button
                onClick={() => setLocation("/dashboard")}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
              >
                Go to Dashboard
              </Button>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
              >
                Get Started
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Automate Your Social Media
            <span className="block mt-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              With AI-Powered Content
            </span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Generate stunning photos and videos, craft engaging captions, and
            schedule posts across all your social media platforms automatically.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            {user ? (
              <Button
                onClick={() => setLocation("/dashboard")}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-lg px-8 py-6"
              >
                Open Dashboard
              </Button>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-lg px-8 py-6"
              >
                Start Free
              </Button>
            )}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 max-w-5xl mx-auto">
          <Card className="bg-white/70 backdrop-blur border-white/20 shadow-lg">
            <CardHeader>
              <Sparkles className="h-12 w-12 text-blue-600 mb-4" />
              <CardTitle>AI Content Generation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Create professional images, videos, and captions using advanced
                AI technology tailored for social media.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 backdrop-blur border-white/20 shadow-lg">
            <CardHeader>
              <Calendar className="h-12 w-12 text-indigo-600 mb-4" />
              <CardTitle>Smart Scheduling</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Post at optimal times for each platform's algorithm to maximize
                engagement and reach.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 backdrop-blur border-white/20 shadow-lg">
            <CardHeader>
              <Share2 className="h-12 w-12 text-purple-600 mb-4" />
              <CardTitle>Multi-Platform</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Connect and manage Instagram, Facebook, Twitter, TikTok, and
                YouTube from one dashboard.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
