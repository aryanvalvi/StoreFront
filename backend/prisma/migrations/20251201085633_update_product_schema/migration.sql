/*
  Warnings:

  - You are about to drop the column `base64` on the `ColorImage` table. All the data in the column will be lost.
  - You are about to drop the column `productColorId` on the `ColorImage` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `OrderItem` table. All the data in the column will be lost.
  - You are about to drop the column `materialColor` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `objectDimension` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `sku` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `stock` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `weight` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the `ProductColor` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[productNo]` on the table `Product` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `Category` table without a default value. This is not possible if the table is not empty.
  - Added the required column `base64Data` to the `ColorImage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `colorVariantId` to the `ColorImage` table without a default value. This is not possible if the table is not empty.
  - Added the required column `colorVariantId` to the `OrderItem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productNo` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Made the column `status` on table `Product` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `updatedAt` to the `Subcategory` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ColorImage" DROP CONSTRAINT "ColorImage_productColorId_fkey";

-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_userId_fkey";

-- DropForeignKey
ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_orderId_fkey";

-- DropForeignKey
ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_productId_fkey";

-- DropForeignKey
ALTER TABLE "ProductColor" DROP CONSTRAINT "ProductColor_productId_fkey";

-- DropForeignKey
ALTER TABLE "Subcategory" DROP CONSTRAINT "Subcategory_categoryId_fkey";

-- DropIndex
DROP INDEX "Product_sku_key";

-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "ColorImage" DROP COLUMN "base64",
DROP COLUMN "productColorId",
ADD COLUMN     "base64Data" TEXT NOT NULL,
ADD COLUMN     "colorVariantId" TEXT NOT NULL,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "imageOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "shippingAddress" TEXT,
ADD COLUMN     "trackingNumber" TEXT;

-- AlterTable
ALTER TABLE "OrderItem" DROP COLUMN "productId",
ADD COLUMN     "colorVariantId" TEXT NOT NULL,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "materialColor",
DROP COLUMN "objectDimension",
DROP COLUMN "sku",
DROP COLUMN "stock",
DROP COLUMN "weight",
ADD COLUMN     "chainLengthInch" DOUBLE PRECISION,
ADD COLUMN     "diamondColor" TEXT,
ADD COLUMN     "diamondCount" INTEGER,
ADD COLUMN     "diamondQuality" TEXT,
ADD COLUMN     "goldWeight" DOUBLE PRECISION,
ADD COLUMN     "heightMm" DOUBLE PRECISION,
ADD COLUMN     "lengthMm" DOUBLE PRECISION,
ADD COLUMN     "productNo" TEXT NOT NULL,
ADD COLUMN     "ringSize" TEXT,
ADD COLUMN     "widthMm" DOUBLE PRECISION,
ALTER COLUMN "status" SET NOT NULL,
ALTER COLUMN "status" SET DEFAULT 'active';

-- AlterTable
ALTER TABLE "Subcategory" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "ProductColor";

-- DropEnum
DROP TYPE "Karat";

-- CreateTable
CREATE TABLE "ProductColorVariant" (
    "id" TEXT NOT NULL,
    "sku" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "stockQty" INTEGER NOT NULL DEFAULT 0,
    "variantPrice" DOUBLE PRECISION,
    "productId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProductColorVariant_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ProductColorVariant_sku_key" ON "ProductColorVariant"("sku");

-- CreateIndex
CREATE INDEX "ProductColorVariant_productId_idx" ON "ProductColorVariant"("productId");

-- CreateIndex
CREATE INDEX "ProductColorVariant_sku_idx" ON "ProductColorVariant"("sku");

-- CreateIndex
CREATE INDEX "ColorImage_colorVariantId_idx" ON "ColorImage"("colorVariantId");

-- CreateIndex
CREATE INDEX "Order_userId_idx" ON "Order"("userId");

-- CreateIndex
CREATE INDEX "Order_status_idx" ON "Order"("status");

-- CreateIndex
CREATE INDEX "OrderItem_orderId_idx" ON "OrderItem"("orderId");

-- CreateIndex
CREATE INDEX "OrderItem_colorVariantId_idx" ON "OrderItem"("colorVariantId");

-- CreateIndex
CREATE UNIQUE INDEX "Product_productNo_key" ON "Product"("productNo");

-- CreateIndex
CREATE INDEX "Product_productNo_idx" ON "Product"("productNo");

-- CreateIndex
CREATE INDEX "Product_categoryId_idx" ON "Product"("categoryId");

-- CreateIndex
CREATE INDEX "Product_subcategoryId_idx" ON "Product"("subcategoryId");

-- AddForeignKey
ALTER TABLE "Subcategory" ADD CONSTRAINT "Subcategory_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductColorVariant" ADD CONSTRAINT "ProductColorVariant_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ColorImage" ADD CONSTRAINT "ColorImage_colorVariantId_fkey" FOREIGN KEY ("colorVariantId") REFERENCES "ProductColorVariant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_colorVariantId_fkey" FOREIGN KEY ("colorVariantId") REFERENCES "ProductColorVariant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
