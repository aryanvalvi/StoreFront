/*
  Warnings:

  - You are about to drop the column `Wishlist` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "Wishlist",
ADD COLUMN     "wishlist" TEXT[] DEFAULT ARRAY[]::TEXT[];
