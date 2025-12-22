/*
  Warnings:

  - You are about to drop the column `experiences` on the `Expert` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Expert" DROP COLUMN "experiences";

-- CreateTable
CREATE TABLE "public"."Experiences" (
    "id" SERIAL NOT NULL,
    "category" TEXT,
    "experienceDescription" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expertId" INTEGER NOT NULL,

    CONSTRAINT "Experiences_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Experiences" ADD CONSTRAINT "Experiences_expertId_fkey" FOREIGN KEY ("expertId") REFERENCES "public"."Expert"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
