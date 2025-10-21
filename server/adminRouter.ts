import { z } from "zod";
import { router, protectedProcedure } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { users } from "../drizzle/schema";
import { updateSubscription } from "./subscriptionHelpers";

// Middleware to check if user is admin
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Admin access required",
    });
  }
  return next({ ctx });
});

export const adminRouter = router({
  // Get all users
  getAllUsers: adminProcedure
    .input(
      z
        .object({
          limit: z.number().optional(),
          offset: z.number().optional(),
        })
        .optional()
    )
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const limit = input?.limit || 50;
      const offset = input?.offset || 0;

      const allUsers = await db
        .select()
        .from(users)
        .limit(limit)
        .offset(offset)
        .orderBy(users.createdAt);

      return allUsers;
    }),

  // Get user by ID
  getUserById: adminProcedure
    .input(z.object({ userId: z.string() }))
    .query(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const result = await db.select().from(users).where(eq(users.id, input.userId)).limit(1);

      if (result.length === 0) {
        throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
      }

      return result[0];
    }),

  // Update user role
  updateUserRole: adminProcedure
    .input(
      z.object({
        userId: z.string(),
        role: z.enum(["user", "admin"]),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db.update(users).set({ role: input.role }).where(eq(users.id, input.userId));

      return { success: true };
    }),

  // Gift subscription to user
  giftSubscription: adminProcedure
    .input(
      z.object({
        userId: z.string(),
        plan: z.enum(["starter", "creator", "pro"]),
        durationMonths: z.number().min(1).max(12),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const endsAt = new Date();
      endsAt.setMonth(endsAt.getMonth() + input.durationMonths);

      await updateSubscription(input.userId, {
        subscriptionStatus: "active",
        subscriptionPlan: input.plan,
        subscriptionEndsAt: endsAt,
      });

      return { success: true, endsAt };
    }),

  // Reset user usage
  resetUserUsage: adminProcedure
    .input(z.object({ userId: z.string() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await db
        .update(users)
        .set({
          postsThisMonth: 0,
          imagesThisMonth: 0,
          videosThisMonth: 0,
          usageResetAt: new Date(),
        })
        .where(eq(users.id, input.userId));

      return { success: true };
    }),

  // Add credits to user
  addCredits: adminProcedure
    .input(
      z.object({
        userId: z.string(),
        posts: z.number().optional(),
        images: z.number().optional(),
        videos: z.number().optional(),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      const result = await db.select().from(users).where(eq(users.id, input.userId)).limit(1);

      if (result.length === 0) {
        throw new TRPCError({ code: "NOT_FOUND", message: "User not found" });
      }

      const user = result[0];

      await db
        .update(users)
        .set({
          postsThisMonth: (user.postsThisMonth || 0) - (input.posts || 0),
          imagesThisMonth: (user.imagesThisMonth || 0) - (input.images || 0),
          videosThisMonth: (user.videosThisMonth || 0) - (input.videos || 0),
        })
        .where(eq(users.id, input.userId));

      return { success: true };
    }),

  // Cancel user subscription
  cancelUserSubscription: adminProcedure
    .input(z.object({ userId: z.string() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) throw new Error("Database not available");

      await updateSubscription(input.userId, {
        subscriptionStatus: "canceled",
        subscriptionEndsAt: new Date(),
      });

      return { success: true };
    }),

  // Get platform statistics
  getStats: adminProcedure.query(async () => {
    const db = await getDb();
    if (!db) throw new Error("Database not available");

    const allUsers = await db.select().from(users);

    const totalUsers = allUsers.length;
    const activeSubscriptions = allUsers.filter(
      (u) => u.subscriptionStatus === "active" || u.subscriptionStatus === "trialing"
    ).length;
    const totalRevenue =
      allUsers
        .filter((u) => u.subscriptionStatus === "active")
        .reduce((sum, u) => {
          const plan = u.subscriptionPlan;
          const prices = { starter: 29, creator: 79, pro: 199 };
          return sum + (prices[plan as keyof typeof prices] || 0);
        }, 0) || 0;

    const planDistribution = {
      starter: allUsers.filter((u) => u.subscriptionPlan === "starter").length,
      creator: allUsers.filter((u) => u.subscriptionPlan === "creator").length,
      pro: allUsers.filter((u) => u.subscriptionPlan === "pro").length,
    };

    return {
      totalUsers,
      activeSubscriptions,
      totalRevenue,
      planDistribution,
    };
  }),

  // Update user subscription plan
  updateUserPlan: adminProcedure
    .input(
      z.object({
        userId: z.string(),
        plan: z.enum(["starter", "creator", "pro"]),
      })
    )
    .mutation(async ({ input }) => {
      await updateSubscription(input.userId, {
        subscriptionPlan: input.plan,
      });

      return { success: true };
    }),
});

