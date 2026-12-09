/*
  Warnings:

  - You are about to drop the column `base64Data` on the `ColorImage` table. All the data in the column will be lost.
  - Added the required column `filePath` to the `ColorImage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `filename` to the `ColorImage` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "ColorImage_colorVariantId_idx";

-- AlterTable
ALTER TABLE "ColorImage" DROP COLUMN "base64Data",
ADD COLUMN     "filePath" TEXT NOT NULL,
ADD COLUMN     "filename" TEXT NOT NULL;
