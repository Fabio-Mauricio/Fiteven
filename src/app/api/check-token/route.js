import { cookies } from "next/headers";
import jwt from 'jsonwebtoken'
import { NextResponse } from "next/server";

const SECRET_KEY = process.env.NEXTAUTH_SECRET

export async function GET() {
  const cookieStore = cookies()

  const token = (await cookieStore).get("token")?.value

  if(!token) {
    return NextResponse.json({loggedIn: false}, {status: 401})
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY)
    console.log(decoded)

    return NextResponse.json({
      loggedIn: true,
      user: decoded
    })
  } catch (e) {
    return NextResponse.json({loggedIn: false}, {status:401})
  }
}