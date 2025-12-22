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

  const { email, password } = await req.json();

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      name: true,
      password: true,
      imageUrl: true
    }
  });


  let expert = null;
  if (!user) {
    expert = await prisma.expert.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        name: true,
        password: true,
        imageUrl: true
      }
    });
  }


  if (!user && !expert) {
    return new Response(JSON.stringify({ error: "Usuário ou Expert inexistente" }), { status: 401 });
  }

  const account = user || expert;
  const accountType = user ? "user" : "expert";

 
  const isValid = await bcrypt.compare(password, account.password);
  if (!isValid) {
    return new Response(JSON.stringify({ error: "Senha inválida" }), {
      status: 401,
    });
  }

  const token = jwt.sign(
    {
      id: account.id,
      email: account.email,
      name: account.name,
      imageUrl: account.imageUrl,
      role: accountType,
    },
    process.env.NEXTAUTH_SECRET,
    { expiresIn: "1d" }
  );


  const res = NextResponse.json(
    {
      message: "Login realizado!",
      token: token,
      accountType: accountType,
    },
    { headers }
  );

  res.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return res;
}
