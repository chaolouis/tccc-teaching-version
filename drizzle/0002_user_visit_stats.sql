CREATE TABLE `userVisitStats` (
  `userId` int NOT NULL,
  `visits` int NOT NULL DEFAULT 0,
  `lastVisitedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`userId`)
);
