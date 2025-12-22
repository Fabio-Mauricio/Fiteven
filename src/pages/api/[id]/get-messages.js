import { PrismaClient } from "@/generated/prisma";
import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'

let prisma
if (!global.prisma) {
  global.prisma = new PrismaClient()
}''
prisma = global.prisma
export default async function GET(req, res) {
  try {
    const { id } = req.query;
    if (!id) return res.status(400).json({ error: "ID do chat é obrigatório" });

   const chat = await prisma.chat.findUnique({
  where: { id: Number(id) },
  include: {
    messages: {
      include: {
        sender: {
          include: {
            user: true,
            expert: true
          }
        }
      },
      orderBy: { createdAt: "asc" }
    },
    participants: {
      include: {
        user: true,
        expert: true
      }
    }
  }
});


res.status(200).json(chat);


    if (!chat) return res.status(404).json({ error: "Chat não encontrado" });

    const messages = chat.messages;
    const participants = chat.participants;

    return res.status(200).json({ messages, participants });
  } catch (e) {
    console.error("Erro ao carregar as mensagens: ", e);
    return res.status(500).json({ error: "Erro interno ao carregar mensagens" });
  }
}