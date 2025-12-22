-- AlterTable
ALTER TABLE "public"."Expert" ADD COLUMN     "averageRating" TEXT;

-- CreateTable
CREATE TABLE "public"."Rating" (
    "id" SERIAL NOT NULL,
    "value" INTEGER NOT NULL,
    "comment" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expertId" INTEGER NOT NULL,

    CONSTRAINT "Rating_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Rating" ADD CONSTRAINT "Rating_expertId_fkey" FOREIGN KEY ("expertId") REFERENCES "public"."Expert"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
