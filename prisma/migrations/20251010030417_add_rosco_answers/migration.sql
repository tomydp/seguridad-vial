/*
  Warnings:

  - You are about to drop the column `answer` on the `RoscoQuestion` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `RoscoQuestion` DROP COLUMN `answer`;

-- CreateTable
CREATE TABLE `RoscoAnswer` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `questionId` INTEGER NOT NULL,
    `text` VARCHAR(191) NOT NULL,
    `preferred` BOOLEAN NOT NULL DEFAULT false,

    INDEX `RoscoAnswer_questionId_idx`(`questionId`),
    UNIQUE INDEX `RoscoAnswer_questionId_text_key`(`questionId`, `text`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `RoscoAnswer` ADD CONSTRAINT `RoscoAnswer_questionId_fkey` FOREIGN KEY (`questionId`) REFERENCES `RoscoQuestion`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- RenameIndex
ALTER TABLE `RoscoTurn` RENAME INDEX `RoscoTurn_questionId_fkey` TO `RoscoTurn_questionId_idx`;
