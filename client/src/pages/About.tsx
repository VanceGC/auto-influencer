import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Users, TrendingUp, Zap, Award, Target, Heart } from "lucide-react";
import { useLocation } from "wouter";

export default function About() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header />
      
      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Empowering Influencers with
            <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI-Powered Automation
            </span>
          </h1>
          <p className="text-xl text-slate-600">
            We're on a mission to help content creators reclaim their time and grow their influence
            through intelligent automation.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                10,000+
              </div>
              <div className="text-slate-600">Active Users</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                2.5M+
              </div>
              <div className="text-slate-600">Posts Scheduled</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">
                500K+
              </div>
              <div className="text-slate-600">AI Content Generated</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
                98%
              </div>
              <div className="text-slate-600">Satisfaction Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Our Story */}
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">Our Story</h2>
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-4 text-slate-700">
            <p>
              Auto Influencer was born from a simple observation: content creators spend countless hours
              on repetitive tasks that could be automated, leaving less time for what truly matters—creating
              great content and connecting with their audience.
            </p>
            <p>
              We saw influencers struggling to maintain consistent posting schedules across multiple
              platforms, spending hours designing graphics, writing captions, and manually scheduling posts.
              Many talented creators were burning out, not from creating content, but from managing it.
            </p>
            <p>
              That's when we decided to build Auto Influencer—a platform that combines cutting-edge AI
              technology with intuitive automation tools. Our goal was simple: give creators their time
              back while helping them grow their influence.
            </p>
            <p>
              Today, we're proud to serve over 10,000 influencers, content creators, and social media
              managers who have collectively saved millions of hours and grown their audiences significantly.
              We've helped creators get monetized faster, secure brand partnerships, and build sustainable
              careers doing what they love.
            </p>
          </div>
        </div>

        {/* Our Values */}
        <div className="max-w-6xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Drives Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Innovation First</h3>
                <p className="text-slate-600">
                  We leverage the latest AI technology to provide cutting-edge tools that keep you ahead
                  of the curve in the fast-paced world of social media.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Creator-Centric</h3>
                <p className="text-slate-600">
                  Every feature we build is designed with creators in mind. Your feedback shapes our
                  roadmap and drives our product decisions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Authentic Growth</h3>
                <p className="text-slate-600">
                  We believe in sustainable, authentic growth. Our tools help you maintain your unique
                  voice while scaling your content production.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Success Stories */}
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Impact We've Made</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Faster Monetization</h3>
                </div>
                <p className="text-slate-600">
                  Our users reach monetization milestones 3x faster than the industry average, with
                  consistent posting and optimized content strategies.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Brand Partnerships</h3>
                </div>
                <p className="text-slate-600">
                  Creators using Auto Influencer report 2.5x more brand partnership opportunities due
                  to consistent, high-quality content output.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Audience Growth</h3>
                </div>
                <p className="text-slate-600">
                  Average follower growth rate of 45% within the first 6 months of using our platform,
                  with higher engagement rates across all platforms.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">Time Saved</h3>
                </div>
                <p className="text-slate-600">
                  Creators save an average of 20+ hours per week on content creation and scheduling,
                  freeing up time for strategy and creativity.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Join Thousands of Successful Creators
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Start your 14-day free trial today and experience the future of social media automation.
            </p>
            <Button
              size="lg"
              onClick={() => setLocation("/")}
              className="bg-white text-blue-600 hover:bg-slate-100 px-8 py-6 text-lg"
            >
              Get Started Free
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

