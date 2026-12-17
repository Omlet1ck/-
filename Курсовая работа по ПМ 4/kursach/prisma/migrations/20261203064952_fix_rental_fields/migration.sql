/*
  Warnings:

  - You are about to drop the column `borrowedAt` on the `BookRental` table. All the data in the column will be lost.
  - You are about to drop the column `instanceId` on the `BookRental` table. All the data in the column will be lost.
  - Added the required column `bookInstanceId` to the `BookRental` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "BookRental" DROP CONSTRAINT "BookRental_instanceId_fkey";

-- AlterTable
ALTER TABLE "BookRental" DROP COLUMN "borrowedAt",
DROP COLUMN "instanceId",
ADD COLUMN     "bookInstanceId" INTEGER NOT NULL,
ADD COLUMN     "rentedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AddForeignKey
ALTER TABLE "BookRental" ADD CONSTRAINT "BookRental_bookInstanceId_fkey" FOREIGN KEY ("bookInstanceId") REFERENCES "BookInstance"("id") ON DELETE CASCADE ON UPDATE CASCADE;
