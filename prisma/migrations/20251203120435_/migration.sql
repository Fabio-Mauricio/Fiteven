/*
  Warnings:

  - You are about to drop the column `expertId` on the `Message` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `Message` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Message" DROP CONSTRAINT "Message_expertId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Message" DROP CONSTRAINT "Message_userId_fkey";

-- AlterTable
ALTER TABLE "public"."Message" DROP COLUMN "expertId",
DROP COLUMN "userId",
ADD COLUMN     "senderParticipantId" INTEGER;

-- AddForeignKey
ALTER TABLE "public"."Message" ADD CONSTRAINT "Message_senderParticipantId_fkey" FOREIGN KEY ("senderParticipantId") REFERENCES "public"."ChatParticipant"("id") ON DELETE SET NULL ON UPDATE CASCADE;
