import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies()
  const token = cookieStore.get("token")?.value;
  if (!token) {
    return Response.json({ loggedIn: false });
  }

  try {
    const decoded = jwt.verify(token, process.env.NEXTAUTH_SECRET);
    return NextResponse.json({ loggedIn: true, user: decoded });
  } catch (e) {
    return Response.json({ loggedIn: false });
  }
}
