import { PrismaClient } from '../../../generated/prisma/client'
import { NextResponse } from 'next/server'

let prisma
if (!global.prisma) {
  global.prisma = new PrismaClient()
}''
prisma = global.prisma

  export default async function GET(req, res) {
    try {
      const { id } = req.query;

      if (!id) {
        return res.status(400).json({ error: "ID não informado" });
      }

      const contacts = await prisma.chat.findMany({
        where: {
          participants: {
            some: {
              OR: [
                { userId: Number(id) },
                { expertId: Number(id) }
              ]
            }
          }
        },
        include: {
          participants: {
            include: {
              user: true,
              expert: true
            }
          },
          messages: {
            orderBy: {
              createdAt: "desc"
            },
            take: 1
          }
        }
      });

      return res.status(200).json(contacts);
    } catch (e) {
      console.error("Erro ao buscar contatos: ", e);
      return res.status(500).json({ error: "Erro interno" });
    }
  }
