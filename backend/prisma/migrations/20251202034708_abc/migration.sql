/*
  Warnings:

  - You are about to drop the column `chainLengthInch` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `diamondColor` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `diamondCount` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `diamondCt` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `diamondQuality` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `goldKt` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `goldWeight` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `heightMm` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `lengthMm` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `metalType` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `ringSize` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `showPriceCut` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `widthMm` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the `ColorImage` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `ProductColorVariant` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "ColorImage" DROP CONSTRAINT "ColorImage_colorVariantId_fkey";

-- DropForeignKey
ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_colorVariantId_fkey";

-- DropForeignKey
ALTER TABLE "ProductColorVariant" DROP CONSTRAINT "ProductColorVariant_productId_fkey";

-- DropIndex
DROP INDEX "Product_categoryId_idx";

-- DropIndex
DROP INDEX "Product_productNo_idx";

-- DropIndex
DROP INDEX "Product_subcategoryId_idx";

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "chainLengthInch",
DROP COLUMN "diamondColor",
DROP COLUMN "diamondCount",
DROP COLUMN "diamondCt",
DROP COLUMN "diamondQuality",
DROP COLUMN "goldKt",
DROP COLUMN "goldWeight",
DROP COLUMN "heightMm",
DROP COLUMN "lengthMm",
DROP COLUMN "metalType",
DROP COLUMN "price",
DROP COLUMN "ringSize",
DROP COLUMN "showPriceCut",
DROP COLUMN "widthMm";

-- DropTable
DROP TABLE "ColorImage";

-- DropTable
DROP TABLE "ProductColorVariant";

-- CreateTable
CREATE TABLE "ProductVariant" (
    "id" TEXT NOT NULL,
    "skuNo" TEXT NOT NULL,
    "metalType" TEXT NOT NULL,
    "goldKt" TEXT,
    "goldWeight" DOUBLE PRECISION,
    "heightMm" DOUBLE PRECISION,
    "widthMm" DOUBLE PRECISION,
    "lengthMm" DOUBLE PRECISION,
    "chainLengthInch" DOUBLE PRECISION,
    "ringSize" TEXT,
    "diamondCt" DOUBLE PRECISION,
    "diamondCount" INTEGER,
    "diamondQuality" TEXT,
    "diamondColor" TEXT,
    "price" DOUBLE PRECISION,
    "stockQty" INTEGER,
    "productId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProductVariant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VariantImage" (
    "id" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "filename" TEXT NOT NULL,
    "imageOrder" INTEGER NOT NULL DEFAULT 0,
    "variantId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VariantImage_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ProductVariant_skuNo_key" ON "ProductVariant"("skuNo");

-- AddForeignKey
ALTER TABLE "ProductVariant" ADD CONSTRAINT "ProductVariant_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VariantImage" ADD CONSTRAINT "VariantImage_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "ProductVariant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_colorVariantId_fkey" FOREIGN KEY ("colorVariantId") REFERENCES "ProductVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
