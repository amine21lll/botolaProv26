import { Team } from '@/lib/types'
import prisma from '@/lib/prisma'

export async function getAllTeams(): Promise<Team[]> {
  const dbTeams = await prisma.team.findMany()
  return dbTeams.map(team => ({
    id: team.id,
    name: team.name,
    shortName: team.shortName || team.name.substring(0, 3).toUpperCase(),
    logo: team.logo || '',
    city: 'Maroc', // Default if not in prisma yet
    stadium: 'Stade', // Default
    founded: team.founded || 0,
    colors: { 
      primary: team.primaryColor, 
      secondary: team.secondaryColor 
    },
    description: team.description || ''
  }))
}

export async function getTeamById(id: string): Promise<Team | undefined> {
  const team = await prisma.team.findUnique({ where: { id } })
  if (!team) return undefined
  
  return {
    id: team.id,
    name: team.name,
    shortName: team.shortName || team.name.substring(0, 3).toUpperCase(),
    logo: team.logo || '',
    city: 'Maroc',
    stadium: 'Stade',
    founded: team.founded || 0,
    colors: { 
      primary: team.primaryColor, 
      secondary: team.secondaryColor 
    },
    description: team.description || ''
  }
}

export async function getTeamsByCity(city: string): Promise<Team[]> {
  const allTeams = await getAllTeams()
  return allTeams.filter(team => team.city.toLowerCase() === city.toLowerCase())
}
