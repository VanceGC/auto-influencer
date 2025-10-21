import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { subscriptionRouter } from "./subscriptionRouter";
import { hasActiveSubscription, checkUsageLimit, incrementUsage } from "./subscriptionHelpers";
import { adminRouter } from "./adminRouter";

export const appRouter = router({
  system: systemRouter,
  subscription: subscriptionRouter,
  admin: adminRouter,

  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Social Accounts
  socialAccounts: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const db = await import("./db");
      return db.getUserSocialAccounts(ctx.user.id);
    }),
    create: protectedProcedure
      .input(
        z.object({
          platform: z.enum(["instagram", "facebook", "twitter", "tiktok", "youtube"]),
          accountName: z.string(),
          accountHandle: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const db = await import("./db");
        const id = `acc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        await db.createSocialAccount({
          id,
          userId: ctx.user.id,
          ...input,
        });
        return { success: true, id };
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.string() }))
      .mutation(async ({ input }) => {
        const db = await import("./db");
        await db.deleteSocialAccount(input.id);
        return { success: true };
      }),
  }),

  // Generated Content
  content: router({
    list: protectedProcedure
      .input(z.object({ limit: z.number().optional() }).optional())
      .query(async ({ ctx, input }) => {
        const db = await import("./db");
        return db.getUserGeneratedContent(ctx.user.id, input?.limit);
      }),
    generateImage: protectedProcedure
      .input(z.object({ prompt: z.string() }))
      .mutation(async ({ ctx, input }) => {
        // Check subscription and usage limits
        const hasSubscription = await hasActiveSubscription(ctx.user.id);
        if (!hasSubscription) {
          throw new Error("Active subscription required");
        }

        const usageCheck = await checkUsageLimit(ctx.user.id, "images");
        if (!usageCheck.allowed) {
          throw new Error(`Image generation limit reached (${usageCheck.limit}/month)`);
        }

        const db = await import("./db");
        const { generateImage } = await import("./_core/imageGeneration");
        const id = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

        await db.createGeneratedContent({
          id,
          userId: ctx.user.id,
          contentType: "image",
          prompt: input.prompt,
          status: "generating",
        });

        try {
          const result = await generateImage({ prompt: input.prompt });
          await db.updateGeneratedContent(id, {
            contentUrl: result.url,
            status: "completed",
          });
          await incrementUsage(ctx.user.id, "images");
          return { success: true, id, url: result.url };
        } catch (error: any) {
          await db.updateGeneratedContent(id, { status: "failed" });
          throw new Error(error.message || "Failed to generate image");
        }
      }),
    generateVideo: protectedProcedure
      .input(z.object({ prompt: z.string() }))
      .mutation(async ({ ctx, input }) => {
        // Check subscription and usage limits
        const hasSubscription = await hasActiveSubscription(ctx.user.id);
        if (!hasSubscription) {
          throw new Error("Active subscription required");
        }

        const usageCheck = await checkUsageLimit(ctx.user.id, "videos");
        if (!usageCheck.allowed) {
          throw new Error(`Video generation limit reached (${usageCheck.limit}/month)`);
        }

        const db = await import("./db");
        const id = `vid_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

        await db.createGeneratedContent({
          id,
          userId: ctx.user.id,
          contentType: "video",
          prompt: input.prompt,
          status: "generating",
        });

        // Video generation would use HeyGen MCP here
        // For now, mark as completed with placeholder
        await db.updateGeneratedContent(id, {
          status: "completed",
          contentUrl: "https://placeholder.com/video",
        });
        await incrementUsage(ctx.user.id, "videos");

        return { success: true, id };
      }),
    generateCaption: protectedProcedure
      .input(z.object({ prompt: z.string() }))
      .mutation(async ({ ctx, input }) => {
        const db = await import("./db");
        const { invokeLLM } = await import("./_core/llm");
        const id = `cap_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

        await db.createGeneratedContent({
          id,
          userId: ctx.user.id,
          contentType: "caption",
          prompt: input.prompt,
          status: "generating",
        });

        try {
          const response = await invokeLLM({
            messages: [
              {
                role: "system",
                content:
                  "You are a social media expert. Generate engaging, concise captions for social media posts. Include relevant hashtags.",
              },
              { role: "user", content: input.prompt },
            ],
          });

          const caption = response.choices[0]?.message?.content || "";

          await db.updateGeneratedContent(id, {
            caption,
            status: "completed",
          });

          return { success: true, id, caption };
        } catch (error: any) {
          await db.updateGeneratedContent(id, { status: "failed" });
          throw new Error(error.message || "Failed to generate caption");
        }
      }),
  }),

  // Scheduled Posts
  scheduledPosts: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const db = await import("./db");
      return db.getUserScheduledPosts(ctx.user.id);
    }),
    create: protectedProcedure
      .input(
        z.object({
          socialAccountId: z.string(),
          caption: z.string(),
          mediaUrls: z.string().optional(),
          scheduledTime: z.string(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const db = await import("./db");
        const id = `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        await db.createScheduledPost({
          id,
          userId: ctx.user.id,
          ...input,
          scheduledTime: new Date(input.scheduledTime),
        });
        return { success: true, id };
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.string() }))
      .mutation(async ({ input }) => {
        const db = await import("./db");
        await db.deleteScheduledPost(input.id);
        return { success: true };
      }),
  }),

  // Content Templates
  templates: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const db = await import("./db");
      return db.getUserContentTemplates(ctx.user.id);
    }),
    create: protectedProcedure
      .input(
        z.object({
          name: z.string(),
          category: z.string().optional(),
          imagePrompt: z.string().optional(),
          captionPrompt: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const db = await import("./db");
        const id = `tpl_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        await db.createContentTemplate({
          id,
          userId: ctx.user.id,
          ...input,
        });
        return { success: true, id };
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.string() }))
      .mutation(async ({ input }) => {
        const db = await import("./db");
        await db.deleteContentTemplate(input.id);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
