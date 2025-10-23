import { PrismaClient } from '../../../generated/prisma'    
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { NextResponse } from 'next/server'

let prisma
if (!global.prisma) {
  global.prisma = new PrismaClient()
}
prisma = global.prisma

export async function POST(req) {
     const headers = new Headers({
    "Access-Control-Allow-Origin": "*", 
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  });

    if (req.method === "OPTIONS") {
    return new NextResponse(null, { status: 204, headers });
  }

        const {email, password} = await req.json()

        const user = await prisma.user.findUnique({where: {email},
        select: {id: true, email: true, name: true, password: true, imageUrl: true}})
        if (!user) {
            return new Response(JSON.stringify({ error: "Usuário inexistente" }), { status: 401 });
        }

        const isValid = await bcrypt.compare(password, user.password)
        if(!isValid) {
            return new Response(JSON.stringify({error: "Senha inválida"}), {status: 401})
        }

        const token = jwt.sign(
            { userId: user.id,
              email: user.email, 
              name: user.name,
              imageUrl: user.imageUrl},
            process.env.NEXTAUTH_SECRET,
            {expiresIn: '1d'}
        )

          const res =  NextResponse.json({ message: "Usuário logado!", token: token } ,{ headers });

          res.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 60 * 24,
          })

          return res
}