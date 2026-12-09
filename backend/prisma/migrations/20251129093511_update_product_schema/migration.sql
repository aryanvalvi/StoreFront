/*
  Warnings:

  - You are about to drop the column `karat` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `mainImage` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `sideImages` on the `Product` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "karat",
DROP COLUMN "mainImage",
DROP COLUMN "sideImages",
ADD COLUMN     "basePrice" DOUBLE PRECISION,
ADD COLUMN     "diamondCt" DOUBLE PRECISION,
ADD COLUMN     "goldKt" TEXT,
ADD COLUMN     "materialColor" TEXT,
ADD COLUMN     "metalType" TEXT,
ADD COLUMN     "objectDimension" JSONB,
ADD COLUMN     "showPriceCut" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "status" TEXT,
ADD COLUMN     "subcategoryId" TEXT,
ADD COLUMN     "weight" DOUBLE PRECISION,
ALTER COLUMN "stock" SET DEFAULT 0;

-- CreateTable
CREATE TABLE "Subcategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "categoryId" TEXT NOT NULL,

    CONSTRAINT "Subcategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductColor" (
    "id" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "productId" TEXT NOT NULL,

    CONSTRAINT "ProductColor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ColorImage" (
    "id" TEXT NOT NULL,
    "base64" TEXT NOT NULL,
    "productColorId" TEXT NOT NULL,

    CONSTRAINT "ColorImage_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Subcategory" ADD CONSTRAINT "Subcategory_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_subcategoryId_fkey" FOREIGN KEY ("subcategoryId") REFERENCES "Subcategory"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductColor" ADD CONSTRAINT "ProductColor_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ColorImage" ADD CONSTRAINT "ColorImage_productColorId_fkey" FOREIGN KEY ("productColorId") REFERENCES "ProductColor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
