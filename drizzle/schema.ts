import { mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  id: varchar("id", { length: 64 }).primaryKey(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Social media platform accounts
export const socialAccounts = mysqlTable("socialAccounts", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: varchar("userId", { length: 64 }).notNull(),
  platform: mysqlEnum("platform", ["instagram", "facebook", "twitter", "tiktok", "youtube"]).notNull(),
  accountName: varchar("accountName", { length: 255 }).notNull(),
  accountHandle: varchar("accountHandle", { length: 255 }),
  isConnected: mysqlEnum("isConnected", ["yes", "no"]).default("no").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
  updatedAt: timestamp("updatedAt").defaultNow(),
});

export type SocialAccount = typeof socialAccounts.$inferSelect;
export type InsertSocialAccount = typeof socialAccounts.$inferInsert;

// Generated content (images, videos, captions)
export const generatedContent = mysqlTable("generatedContent", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: varchar("userId", { length: 64 }).notNull(),
  contentType: mysqlEnum("contentType", ["image", "video", "caption"]).notNull(),
  prompt: text("prompt"),
  contentUrl: text("contentUrl"),
  caption: text("caption"),
  status: mysqlEnum("status", ["generating", "completed", "failed"]).default("generating").notNull(),
  createdAt: timestamp("createdAt").defaultNow(),
});

export type GeneratedContent = typeof generatedContent.$inferSelect;
export type InsertGeneratedContent = typeof generatedContent.$inferInsert;

// Scheduled posts
export const scheduledPosts = mysqlTable("scheduledPosts", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: varchar("userId", { length: 64 }).notNull(),
  contentId: varchar("contentId", { length: 64 }),
  socialAccountId: varchar("socialAccountId", { length: 64 }).notNull(),
  caption: text("caption"),
  mediaUrls: text("mediaUrls"),
  scheduledTime: timestamp("scheduledTime").notNull(),
  status: mysqlEnum("status", ["scheduled", "posted", "failed", "cancelled"]).default("scheduled").notNull(),
  postUrl: text("postUrl"),
  createdAt: timestamp("createdAt").defaultNow(),
  postedAt: timestamp("postedAt"),
});

export type ScheduledPost = typeof scheduledPosts.$inferSelect;
export type InsertScheduledPost = typeof scheduledPosts.$inferInsert;

// Content templates for AI generation
export const contentTemplates = mysqlTable("contentTemplates", {
  id: varchar("id", { length: 64 }).primaryKey(),
  userId: varchar("userId", { length: 64 }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 100 }),
  imagePrompt: text("imagePrompt"),
  captionPrompt: text("captionPrompt"),
  createdAt: timestamp("createdAt").defaultNow(),
});

export type ContentTemplate = typeof contentTemplates.$inferSelect;
export type InsertContentTemplate = typeof contentTemplates.$inferInsert;
