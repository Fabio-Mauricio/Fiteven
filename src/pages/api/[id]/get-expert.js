import { PrismaClient } from '../../../generated/prisma/client'
import { NextResponse } from 'next/server'

let prisma
if (!global.prisma) {
  global.prisma = new PrismaClient()
}''
prisma = global.prisma

export default async function GET( req, res) {
    const {id} = req.query

    const expert = await prisma.Expert.findUnique({
        where: {
            id: Number(id)
        },
        include: {
          experiences: true
        }
    })
    console.log(expert)
     if (!expert) {
            return res.json(JSON.stringify({ error: "Não encontrado!" }).status(401));
        }

          return res.json({ expert: expert });

}