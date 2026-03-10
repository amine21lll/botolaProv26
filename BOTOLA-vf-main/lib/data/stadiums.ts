import { Stadium, StadiumSection } from '@/lib/types'
import prisma from '@/lib/prisma'

const defaultSections: StadiumSection[] = [
  { id: 'tribune-honneur', name: 'Tribune d\'Honneur', capacity: 5000, price: 300, color: '#c4a35a', available: 340 },
  { id: 'tribune-couverte', name: 'Tribune Couverte', capacity: 10000, price: 150, color: '#1a472a', available: 750 },
  { id: 'tribune-est', name: 'Tribune Est', capacity: 12000, price: 80, color: '#2563eb', available: 920 },
  { id: 'tribune-ouest', name: 'Tribune Ouest', capacity: 12000, price: 80, color: '#dc2626', available: 880 }
]

export async function getAllStadiums(): Promise<Stadium[]> {
  const dbStadiums = await prisma.stadium.findMany()
  return dbStadiums.map(s => ({
    id: s.id,
    name: s.name,
    city: s.city,
    capacity: s.capacity,
    image: s.image || '',
    address: s.address || '',
    description: s.description || '',
    sections: defaultSections // Mock sections for now
  }))
}

export async function getStadiumById(id: string): Promise<Stadium | undefined> {
  const s = await prisma.stadium.findUnique({ where: { id } })
  if (!s) return undefined
  
  return {
    id: s.id,
    name: s.name,
    city: s.city,
    capacity: s.capacity,
    image: s.image || '',
    address: s.address || '',
    description: s.description || '',
    sections: defaultSections
  }
}

export async function getStadiumByCity(city: string): Promise<Stadium | undefined> {
  const s = await prisma.stadium.findFirst({ 
    where: { city: { equals: city } } 
  })
  if (!s) return undefined
  
  return {
    id: s.id,
    name: s.name,
    city: s.city,
    capacity: s.capacity,
    image: s.image || '',
    address: s.address || '',
    description: s.description || '',
    sections: defaultSections
  }
}
