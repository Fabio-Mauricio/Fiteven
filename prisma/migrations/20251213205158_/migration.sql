-- CreateTable
CREATE TABLE "public"."Speciality" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Speciality_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."_ExpertToSpeciality" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_ExpertToSpeciality_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Speciality_name_key" ON "public"."Speciality"("name");

-- CreateIndex
CREATE INDEX "_ExpertToSpeciality_B_index" ON "public"."_ExpertToSpeciality"("B");

-- AddForeignKey
ALTER TABLE "public"."_ExpertToSpeciality" ADD CONSTRAINT "_ExpertToSpeciality_A_fkey" FOREIGN KEY ("A") REFERENCES "public"."Expert"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_ExpertToSpeciality" ADD CONSTRAINT "_ExpertToSpeciality_B_fkey" FOREIGN KEY ("B") REFERENCES "public"."Speciality"("id") ON DELETE CASCADE ON UPDATE CASCADE;
