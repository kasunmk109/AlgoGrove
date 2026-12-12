CREATE TABLE `profiles` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`created` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `progress` (
	`profile` text NOT NULL,
	`lesson` integer NOT NULL,
	`xp` integer NOT NULL,
	`time` integer NOT NULL,
	PRIMARY KEY(`profile`, `lesson`),
	FOREIGN KEY (`profile`) REFERENCES `profiles`(`id`) ON UPDATE no action ON DELETE no action
);
