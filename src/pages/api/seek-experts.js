import { PrismaClient } from '../../generated/prisma/client'

let prisma
if (!global.prisma) {
  global.prisma = new PrismaClient()
}
prisma = global.prisma

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, specialitie } = req.body
  const specialityId = specialitie ? Number(specialitie) : null

 const filters = []

  if (specialityId) {
  filters.push({
    specialities: {
      some: { id: specialityId }
    }
  })
}

if (name) {
  filters.push({
    name: { contains: name, mode: 'insensitive' }
  })
}

if (specialitie) {
  filters.push({
    specialities: {
      some: {
        id: Number(specialitie)
      }
    }
  })
}

const experts = await prisma.expert.findMany({
  where: { AND: filters },
  include: {
    specialities: true,
    ratings: true
  }
})

  return res.status(200).json({ experts })
}
