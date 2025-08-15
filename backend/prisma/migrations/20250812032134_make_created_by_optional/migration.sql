-- DropForeignKey
ALTER TABLE `barang` DROP FOREIGN KEY `Barang_createdBy_fkey`;

-- DropIndex
DROP INDEX `Barang_createdBy_fkey` ON `barang`;

-- AlterTable
ALTER TABLE `barang` MODIFY `createdBy` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Barang` ADD CONSTRAINT `Barang_createdBy_fkey` FOREIGN KEY (`createdBy`) REFERENCES `users`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
