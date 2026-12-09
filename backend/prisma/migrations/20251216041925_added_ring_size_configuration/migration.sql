-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "basePrice" DOUBLE PRECISION,
ADD COLUMN     "customRingSizeMm" DOUBLE PRECISION,
ADD COLUMN     "customRingSizeUS" TEXT,
ADD COLUMN     "ringSizeAdjustment" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "ProductVariant" ADD COLUMN     "baseRingSizeMm" DOUBLE PRECISION,
ADD COLUMN     "maxRingSizeMm" DOUBLE PRECISION,
ADD COLUMN     "minRingSizeMm" DOUBLE PRECISION,
ADD COLUMN     "pricePerMmChange" DOUBLE PRECISION;
