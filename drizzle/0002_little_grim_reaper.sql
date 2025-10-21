ALTER TABLE `users` ADD `stripeCustomerId` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `stripeSubscriptionId` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `stripePriceId` varchar(255);--> statement-breakpoint
ALTER TABLE `users` ADD `subscriptionStatus` enum('active','canceled','incomplete','incomplete_expired','past_due','trialing','unpaid');--> statement-breakpoint
ALTER TABLE `users` ADD `subscriptionPlan` enum('starter','creator','pro');--> statement-breakpoint
ALTER TABLE `users` ADD `subscriptionEndsAt` timestamp;--> statement-breakpoint
ALTER TABLE `users` ADD `trialEndsAt` timestamp;--> statement-breakpoint
ALTER TABLE `users` ADD `postsThisMonth` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `users` ADD `imagesThisMonth` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `users` ADD `videosThisMonth` int DEFAULT 0;--> statement-breakpoint
ALTER TABLE `users` ADD `usageResetAt` timestamp DEFAULT (now());