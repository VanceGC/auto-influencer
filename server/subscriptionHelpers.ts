import { eq } from "drizzle-orm";
import { subscriptionPlans, type SubscriptionPlan } from "../drizzle/schema";
import { getDb } from "./db";

/**
 * Check if user has an active subscription
 */
export async function hasActiveSubscription(userId: string): Promise<boolean> {
  const db = await getDb();
  if (!db) return false;

  const { users } = await import("../drizzle/schema");
  const result = await db.select().from(users).where(eq(users.id, userId)).limit(1);

  if (result.length === 0) return false;

  const user = result[0];
  const now = new Date();

  // Check if in trial period
  if (user.trialEndsAt && user.trialEndsAt > now) {
    return true;
  }

  // Check if subscription is active
  return user.subscriptionStatus === "active" || user.subscriptionStatus === "trialing";
}

/**
 * Get user's subscription plan limits
 */
export async function getUserLimits(userId: string) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const { users } = await import("../drizzle/schema");
  const result = await db.select().from(users).where(eq(users.id, userId)).limit(1);

  if (result.length === 0) {
    throw new Error("User not found");
  }

  const user = result[0];
  const plan = user.subscriptionPlan || "starter";

  return subscriptionPlans[plan as SubscriptionPlan].limits;
}

/**
 * Check if user has reached usage limit for a specific resource
 */
export async function checkUsageLimit(
  userId: string,
  resource: "posts" | "images" | "videos" | "socialAccounts"
): Promise<{ allowed: boolean; limit: number; current: number }> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const { users } = await import("../drizzle/schema");
  const result = await db.select().from(users).where(eq(users.id, userId)).limit(1);

  if (result.length === 0) {
    throw new Error("User not found");
  }

  const user = result[0];
  const limits = await getUserLimits(userId);

  // Reset usage if it's a new month
  const now = new Date();
  const resetDate = user.usageResetAt || new Date();
  const daysSinceReset = Math.floor((now.getTime() - resetDate.getTime()) / (1000 * 60 * 60 * 24));

  if (daysSinceReset >= 30) {
    await db
      .update(users)
      .set({
        postsThisMonth: 0,
        imagesThisMonth: 0,
        videosThisMonth: 0,
        usageResetAt: now,
      })
      .where(eq(users.id, userId));

    return {
      allowed: true,
      limit: limits[resource],
      current: 0,
    };
  }

  // Check current usage
  let current = 0;
  switch (resource) {
    case "posts":
      current = user.postsThisMonth || 0;
      break;
    case "images":
      current = user.imagesThisMonth || 0;
      break;
    case "videos":
      current = user.videosThisMonth || 0;
      break;
    case "socialAccounts":
      // Count actual social accounts
      const { socialAccounts } = await import("../drizzle/schema");
      const accounts = await db
        .select()
        .from(socialAccounts)
        .where(eq(socialAccounts.userId, userId));
      current = accounts.length;
      break;
  }

  return {
    allowed: current < limits[resource],
    limit: limits[resource],
    current,
  };
}

/**
 * Increment usage counter for a resource
 */
export async function incrementUsage(
  userId: string,
  resource: "posts" | "images" | "videos"
): Promise<void> {
  const db = await getDb();
  if (!db) return;

  const { users } = await import("../drizzle/schema");
  const result = await db.select().from(users).where(eq(users.id, userId)).limit(1);

  if (result.length === 0) return;

  const user = result[0];

  switch (resource) {
    case "posts":
      await db
        .update(users)
        .set({ postsThisMonth: (user.postsThisMonth || 0) + 1 })
        .where(eq(users.id, userId));
      break;
    case "images":
      await db
        .update(users)
        .set({ imagesThisMonth: (user.imagesThisMonth || 0) + 1 })
        .where(eq(users.id, userId));
      break;
    case "videos":
      await db
        .update(users)
        .set({ videosThisMonth: (user.videosThisMonth || 0) + 1 })
        .where(eq(users.id, userId));
      break;
  }
}

/**
 * Update user's subscription information from Stripe
 */
export async function updateSubscription(
  userId: string,
  data: {
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
    stripePriceId?: string;
    subscriptionStatus?: string;
    subscriptionPlan?: SubscriptionPlan;
    subscriptionEndsAt?: Date;
  }
): Promise<void> {
  const db = await getDb();
  if (!db) return;

  const { users } = await import("../drizzle/schema");

  await db
    .update(users)
    .set({
      ...data,
      subscriptionStatus: data.subscriptionStatus as any,
      subscriptionPlan: data.subscriptionPlan as any,
    })
    .where(eq(users.id, userId));
}

