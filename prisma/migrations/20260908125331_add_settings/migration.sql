-- CreateTable
CREATE TABLE "Settings" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT 'singleton',
    "lastFrostDate" DATETIME,
    "firstFrostDate" DATETIME,
    "updatedAt" DATETIME NOT NULL
);
