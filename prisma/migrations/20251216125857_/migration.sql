/*
  Warnings:

  - Added the required column `receiverParticipantId` to the `Message` table without a default value. This is not possible if the table is not empty.
  - Made the column `senderParticipantId` on table `Message` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "public"."Message" DROP CONSTRAINT "Message_senderParticipantId_fkey";

-- AlterTable
ALTER TABLE "public"."Message" ADD COLUMN     "receiverParticipantId" INTEGER NOT NULL,
ALTER COLUMN "senderParticipantId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Message" ADD CONSTRAINT "Message_senderParticipantId_fkey" FOREIGN KEY ("senderParticipantId") REFERENCES "public"."ChatParticipant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Message" ADD CONSTRAINT "Message_receiverParticipantId_fkey" FOREIGN KEY ("receiverParticipantId") REFERENCES "public"."ChatParticipant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
