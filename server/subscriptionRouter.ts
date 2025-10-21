import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { createCheckoutSession, createPortalSession } from "./_core/stripe";
import { subscriptionPlans } from "../drizzle/schema";
import { hasActiveSubscription, getUserLimits, checkUsageLimit } from "./subscriptionHelpers";

export const subscriptionRouter = router({
  // Get current subscription status
  getStatus: protectedProcedure.query(async ({ ctx }) => {
    const hasActive = await hasActiveSubscription(ctx.user.id);
    const limits = await getUserLimits(ctx.user.id);

    return {
      hasActiveSubscription: hasActive,
      plan: ctx.user.subscriptionPlan,
      status: ctx.user.subscriptionStatus,
      trialEndsAt: ctx.user.trialEndsAt,
      subscriptionEndsAt: ctx.user.subscriptionEndsAt,
      limits,
      usage: {
        posts: ctx.user.postsThisMonth || 0,
        images: ctx.user.imagesThisMonth || 0,
        videos: ctx.user.videosThisMonth || 0,
      },
    };
  }),

  // Get available plans
  getPlans: publicProcedure.query(() => {
    return Object.entries(subscriptionPlans).map(([key, plan]) => ({
      id: key,
      ...plan,
    }));
  }),

  // Create checkout session
  createCheckout: protectedProcedure
    .input(
      z.object({
        plan: z.enum(["starter", "creator", "pro"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const plan = subscriptionPlans[input.plan];

      if (!ctx.user.email) {
        throw new Error("User email is required");
      }

      const session = await createCheckoutSession({
        userId: ctx.user.id,
        userEmail: ctx.user.email,
        priceId: plan.stripePriceId,
        successUrl: `${process.env.VITE_APP_URL || "http://localhost:3000"}/dashboard?checkout=success`,
        cancelUrl: `${process.env.VITE_APP_URL || "http://localhost:3000"}/pricing?checkout=canceled`,
      });

      return {
        sessionId: session.id,
        url: session.url,
      };
    }),

  // Create portal session for managing subscription
  createPortal: protectedProcedure.mutation(async ({ ctx }) => {
    if (!ctx.user.stripeCustomerId) {
      throw new Error("No Stripe customer ID found");
    }

    const session = await createPortalSession({
      customerId: ctx.user.stripeCustomerId,
      returnUrl: `${process.env.VITE_APP_URL || "http://localhost:3000"}/dashboard`,
    });

    return {
      url: session.url,
    };
  }),

  // Check usage limit
  checkLimit: protectedProcedure
    .input(
      z.object({
        resource: z.enum(["posts", "images", "videos", "socialAccounts"]),
      })
    )
    .query(async ({ ctx, input }) => {
      return await checkUsageLimit(ctx.user.id, input.resource);
    }),
});

