import { PrismaClient } from '../../../generated/prisma/client'
import { NextResponse } from 'next/server'

let prisma
if (!global.prisma) {
  global.prisma = new PrismaClient()
}''
prisma = global.prisma

export default async function GET(req, res) {
    const {id} = req.query
  try {
    const chat = await prisma.Chat.findMany({
      where: {
        id: Number(id)
      },
      include: {
        participants: {
            include: {
                user: true,
                expert: true
            }
        },
        messages: {
            orderBy: {createdAt: 'desc'},
            take: 1
        },
      }
    })

    return res.status(201).json(chat)
  } catch(e) {
    console.error("Erro ao buscar chat: ", e)
  }
    
}