CREATE TABLE `counts` (
	`key` text PRIMARY KEY NOT NULL,
	`total` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `items` (
	`id` text PRIMARY KEY NOT NULL,
	`kind` text NOT NULL,
	`doc` text NOT NULL,
	`rev` integer NOT NULL,
	`at` integer NOT NULL
);
