CREATE TABLE `siteVisitStats` (
	`id` varchar(32) NOT NULL,
	`visits` int NOT NULL DEFAULT 0,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `siteVisitStats_id` PRIMARY KEY(`id`)
);
