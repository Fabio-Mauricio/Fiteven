import { PrismaClient } from "@/generated/prisma";
import bcrypt from "bcryptjs";
import formidable from "formidable";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();export default async function POST(req, res) {
  try {
    const { expertId, value, comment } =  req.body;

    const existingExpert = await prisma.expert.findUnique({ where: { id: expertId } });
    if (!existingExpert) {
      return res.status(400).json({ error: "Usuário não cadastrado." });
    }
    
    const rating = await prisma.Rating.create({
      data: { 
        value,
        comment,
        expertId
      },
    });

    return res.status(201).json({
      message: "Avaliação enviada com sucesso!",
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Erro ao enviar avaliação" });
  }
};

