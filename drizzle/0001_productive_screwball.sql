CREATE TABLE `contentTemplates` (
	`id` varchar(64) NOT NULL,
	`userId` varchar(64) NOT NULL,
	`name` varchar(255) NOT NULL,
	`category` varchar(100),
	`imagePrompt` text,
	`captionPrompt` text,
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `contentTemplates_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `generatedContent` (
	`id` varchar(64) NOT NULL,
	`userId` varchar(64) NOT NULL,
	`contentType` enum('image','video','caption') NOT NULL,
	`prompt` text,
	`contentUrl` text,
	`caption` text,
	`status` enum('generating','completed','failed') NOT NULL DEFAULT 'generating',
	`createdAt` timestamp DEFAULT (now()),
	CONSTRAINT `generatedContent_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `scheduledPosts` (
	`id` varchar(64) NOT NULL,
	`userId` varchar(64) NOT NULL,
	`contentId` varchar(64),
	`socialAccountId` varchar(64) NOT NULL,
	`caption` text,
	`mediaUrls` text,
	`scheduledTime` timestamp NOT NULL,
	`status` enum('scheduled','posted','failed','cancelled') NOT NULL DEFAULT 'scheduled',
	`postUrl` text,
	`createdAt` timestamp DEFAULT (now()),
	`postedAt` timestamp,
	CONSTRAINT `scheduledPosts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `socialAccounts` (
	`id` varchar(64) NOT NULL,
	`userId` varchar(64) NOT NULL,
	`platform` enum('instagram','facebook','twitter','tiktok','youtube') NOT NULL,
	`accountName` varchar(255) NOT NULL,
	`accountHandle` varchar(255),
	`isConnected` enum('yes','no') NOT NULL DEFAULT 'no',
	`createdAt` timestamp DEFAULT (now()),
	`updatedAt` timestamp DEFAULT (now()),
	CONSTRAINT `socialAccounts_id` PRIMARY KEY(`id`)
);
