-- AlterTable
ALTER TABLE "User" ADD COLUMN     "Wishlist" TEXT[] DEFAULT ARRAY[]::TEXT[];
