import { cookies } from "next/headers";
import jwt from 'jsonwebtoken'

export async function GET() {
    const cookieStore = cookies()
    const token = (await cookieStore).get("token")?.value

    if(!token)
        return Response.json({loggedIn: false})

    try {
        const decoded = jwt.verify(token, process.env.NEXTAUTH_SECRET)
        return Response.json({loggedIn: true, user: decoded})
    } catch {
        return Response.json({loggedIn: false}, {status: 401})
    }
}