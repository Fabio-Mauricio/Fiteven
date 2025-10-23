import { PrismaClient } from '../../../generated/prisma'    
import bcrypt from 'bcryptjs'

let prisma
if (!global.prisma) {
  global.prisma = new PrismaClient()
}
prisma = global.prisma

export async function POST(req) {
    try {
        const {name, email, password, imageUrl} = await req.json()

        const existingUser = await prisma.user.findUnique({where: {email}})
        if (existingUser) {
            return new Response(JSON.stringify({error: 'Email já cadastrado.'}), {status: 400})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data: {name, email, password: hashedPassword, imageUrl}
        })

        return new Response(JSON.stringify({message: 'Usuário cadastrado com sucesso!', user}), {status: 201})
    } catch (error) {
        console.log(error)
        return new Response(JSON.stringify({error: 'Erro ao cadastrar usuário'}), {status: 500})
    }
}