import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.id) {
    throw new Error("User ID is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      id: user.id,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role === undefined) {
      if (user.id === ENV.ownerId) {
        user.role = 'admin';
        values.role = 'admin';
        updateSet.role = 'admin';
      }
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUser(id: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Social Accounts
export async function getUserSocialAccounts(userId: string) {
  const db = await getDb();
  if (!db) return [];
  const { socialAccounts } = await import("../drizzle/schema");
  return db.select().from(socialAccounts).where(eq(socialAccounts.userId, userId));
}

export async function createSocialAccount(account: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { socialAccounts } = await import("../drizzle/schema");
  await db.insert(socialAccounts).values(account);
}

export async function deleteSocialAccount(accountId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { socialAccounts } = await import("../drizzle/schema");
  await db.delete(socialAccounts).where(eq(socialAccounts.id, accountId));
}

// Generated Content
export async function getUserGeneratedContent(userId: string, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  const { generatedContent } = await import("../drizzle/schema");
  const { desc } = await import("drizzle-orm");
  return db.select().from(generatedContent)
    .where(eq(generatedContent.userId, userId))
    .orderBy(desc(generatedContent.createdAt))
    .limit(limit);
}

export async function createGeneratedContent(content: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { generatedContent } = await import("../drizzle/schema");
  await db.insert(generatedContent).values(content);
}

export async function updateGeneratedContent(contentId: string, updates: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { generatedContent } = await import("../drizzle/schema");
  await db.update(generatedContent)
    .set(updates)
    .where(eq(generatedContent.id, contentId));
}

export async function getGeneratedContentById(contentId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const { generatedContent } = await import("../drizzle/schema");
  const result = await db.select().from(generatedContent)
    .where(eq(generatedContent.id, contentId))
    .limit(1);
  return result[0];
}

// Scheduled Posts
export async function getUserScheduledPosts(userId: string) {
  const db = await getDb();
  if (!db) return [];
  const { scheduledPosts } = await import("../drizzle/schema");
  const { desc } = await import("drizzle-orm");
  return db.select().from(scheduledPosts)
    .where(eq(scheduledPosts.userId, userId))
    .orderBy(desc(scheduledPosts.scheduledTime));
}

export async function createScheduledPost(post: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { scheduledPosts } = await import("../drizzle/schema");
  await db.insert(scheduledPosts).values(post);
}

export async function updateScheduledPost(postId: string, updates: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { scheduledPosts } = await import("../drizzle/schema");
  await db.update(scheduledPosts)
    .set(updates)
    .where(eq(scheduledPosts.id, postId));
}

export async function deleteScheduledPost(postId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { scheduledPosts } = await import("../drizzle/schema");
  await db.delete(scheduledPosts).where(eq(scheduledPosts.id, postId));
}

// Content Templates
export async function getUserContentTemplates(userId: string) {
  const db = await getDb();
  if (!db) return [];
  const { contentTemplates } = await import("../drizzle/schema");
  return db.select().from(contentTemplates)
    .where(eq(contentTemplates.userId, userId));
}

export async function createContentTemplate(template: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { contentTemplates } = await import("../drizzle/schema");
  await db.insert(contentTemplates).values(template);
}

export async function deleteContentTemplate(templateId: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const { contentTemplates } = await import("../drizzle/schema");
  await db.delete(contentTemplates).where(eq(contentTemplates.id, templateId));
}
