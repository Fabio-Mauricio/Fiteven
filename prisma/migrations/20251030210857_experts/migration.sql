/*
  Warnings:

  - You are about to drop the column `availableTime` on the `Expert` table. All the data in the column will be lost.
  - You are about to drop the column `complement` on the `Expert` table. All the data in the column will be lost.
  - You are about to drop the column `neighborhood` on the `Expert` table. All the data in the column will be lost.
  - You are about to drop the column `number` on the `Expert` table. All the data in the column will be lost.
  - You are about to drop the column `street` on the `Expert` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."Expert" DROP COLUMN "availableTime",
DROP COLUMN "complement",
DROP COLUMN "neighborhood",
DROP COLUMN "number",
DROP COLUMN "street",
ALTER COLUMN "experiences" DROP NOT NULL,
ALTER COLUMN "descExperiences" DROP NOT NULL,
ALTER COLUMN "clients" DROP NOT NULL;
