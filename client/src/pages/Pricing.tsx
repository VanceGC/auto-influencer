import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Check, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

export default function Pricing() {
  const { user, isAuthenticated } = useAuth();
  const { data: plans, isLoading } = trpc.subscription.getPlans.useQuery();

  const createCheckout = trpc.subscription.createCheckout.useMutation({
    onSuccess: (data) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create checkout session");
    },
  });

  const handleSelectPlan = (planId: "starter" | "creator" | "pro") => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }

    createCheckout.mutate({ plan: planId });
  };

  const features = {
    starter: [
      "20 scheduled posts/month",
      "20 AI image generations",
      "20 AI caption generations",
      "2 AI video generations",
      "3 connected social accounts",
      "Basic templates",
      "Email support",
    ],
    creator: [
      "100 scheduled posts/month",
      "100 AI image generations",
      "100 AI caption generations",
      "10 AI video generations",
      "10 connected social accounts",
      "Unlimited templates",
      "Advanced analytics",
      "Priority support",
    ],
    pro: [
      "300 scheduled posts/month",
      "300 AI image generations",
      "300 AI caption generations",
      "30 AI video generations",
      "Unlimited social accounts",
      "Unlimited templates",
      "Advanced analytics",
      "Priority support",
      "White-label option",
      "API access",
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Choose Your Plan
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Start with a 14-day free trial. No credit card required.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans?.map((plan) => (
              <Card
                key={plan.id}
                className={`relative ${
                  plan.id === "creator"
                    ? "border-2 border-blue-500 shadow-xl scale-105"
                    : "border-slate-200"
                }`}
              >
                {plan.id === "creator" && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                      <Sparkles className="h-4 w-4" />
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-5xl font-bold">${plan.price}</span>
                    <span className="text-slate-600">/month</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-2">
                    14-day free trial included
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {features[plan.id as keyof typeof features].map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      plan.id === "creator"
                        ? "bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                        : ""
                    }`}
                    onClick={() => handleSelectPlan(plan.id as any)}
                    disabled={createCheckout.isPending}
                  >
                    {createCheckout.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Start Free Trial"
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
            <div>
              <h3 className="font-semibold mb-2">Can I cancel anytime?</h3>
              <p className="text-slate-600">
                Yes, you can cancel your subscription at any time from your dashboard.
                No questions asked.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What happens after the trial?</h3>
              <p className="text-slate-600">
                After your 14-day free trial, you'll be charged monthly. You can cancel
                before the trial ends to avoid any charges.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Can I upgrade or downgrade?</h3>
              <p className="text-slate-600">
                Yes, you can change your plan at any time. Changes take effect
                immediately and we'll prorate the difference.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
              <p className="text-slate-600">
                We accept all major credit cards through Stripe, our secure payment
                processor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

