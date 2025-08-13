import { PrismaClient } from '@prisma/client'

// Déclarez une variable globale pour stocker l'instance de Prisma
declare global {
  var prisma: PrismaClient | undefined
}

// Créez l'instance unique de Prisma
const prisma = globalThis.prisma || new PrismaClient()

// En environnement de développement, assignez l'instance à la variable globale
// pour qu'elle ne soit pas recréée à chaque rechargement à chaud (hot reload).
if (process.env.NODE_ENV !== 'production') {
  globalThis.prisma = prisma
}

export default prisma;