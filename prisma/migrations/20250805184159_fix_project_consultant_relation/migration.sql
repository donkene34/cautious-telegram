-- DropIndex
DROP INDEX `Skill_consultantId_fkey` ON `skill`;

-- DropIndex
DROP INDEX `Task_consultantId_fkey` ON `task`;

-- DropIndex
DROP INDEX `Task_projectId_fkey` ON `task`;

-- AlterTable
ALTER TABLE `project` ADD COLUMN `consultantId` VARCHAR(191) NULL,
    ALTER COLUMN `status` DROP DEFAULT;

-- AddForeignKey
ALTER TABLE `Project` ADD CONSTRAINT `Project_consultantId_fkey` FOREIGN KEY (`consultantId`) REFERENCES `Consultant`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Skill` ADD CONSTRAINT `Skill_consultantId_fkey` FOREIGN KEY (`consultantId`) REFERENCES `Consultant`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Task` ADD CONSTRAINT `Task_projectId_fkey` FOREIGN KEY (`projectId`) REFERENCES `Project`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Task` ADD CONSTRAINT `Task_consultantId_fkey` FOREIGN KEY (`consultantId`) REFERENCES `Consultant`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
