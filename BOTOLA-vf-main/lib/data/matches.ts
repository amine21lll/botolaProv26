import { Match } from '@/lib/types'
import prisma from '@/lib/prisma'

function formatMatch(m: any): Match {
  return {
    id: m.id,
    homeTeam: {
      id: m.homeTeam.id,
      name: m.homeTeam.name,
      shortName: m.homeTeam.shortName || '',
      logo: m.homeTeam.logo || '',
      city: 'Maroc',
      stadium: m.stadium.name,
      founded: m.homeTeam.founded || 0,
      colors: { primary: m.homeTeam.primaryColor, secondary: m.homeTeam.secondaryColor },
      description: m.homeTeam.description || ''
    },
    awayTeam: {
      id: m.awayTeam.id,
      name: m.awayTeam.name,
      shortName: m.awayTeam.shortName || '',
      logo: m.awayTeam.logo || '',
      city: 'Maroc',
      stadium: 'Stade',
      founded: m.awayTeam.founded || 0,
      colors: { primary: m.awayTeam.primaryColor, secondary: m.awayTeam.secondaryColor },
      description: m.awayTeam.description || ''
    },
    stadium: {
      id: m.stadium.id,
      name: m.stadium.name,
      city: m.stadium.city,
      capacity: m.stadium.capacity,
      image: m.stadium.image || '',
      address: m.stadium.address || '',
      description: m.stadium.description || '',
      sections: [] // Simplified for now
    },
    date: m.date.toISOString().split('T')[0],
    time: m.date.toISOString().split('T')[1].substring(0, 5),
    competition: 'Botola Pro Inwi',
    journee: m.journee || 0,
    status: m.status === 'FINISHED' ? 'finished' : (m.status === 'LIVE' ? 'live' : 'upcoming'),
    score: (m.homeScore !== null && m.awayScore !== null) ? { home: m.homeScore, away: m.awayScore } : undefined,
    availableTickets: m.stadium.capacity // Simplified
  }
}

export async function getUpcomingMatches(): Promise<Match[]> {
  const dbMatches = await prisma.match.findMany({
    where: { status: { not: 'FINISHED' } },
    include: { homeTeam: true, awayTeam: true, stadium: true },
    orderBy: { date: 'asc' }
  })
  return dbMatches.map(formatMatch)
}

export async function getMatchById(id: string): Promise<Match | undefined> {
  const m = await prisma.match.findUnique({
    where: { id },
    include: { homeTeam: true, awayTeam: true, stadium: true }
  })
  return m ? formatMatch(m) : undefined
}

export async function getMatchesByTeam(teamId: string): Promise<Match[]> {
  const dbMatches = await prisma.match.findMany({
    where: {
      OR: [{ homeTeamId: teamId }, { awayTeamId: teamId }]
    },
    include: { homeTeam: true, awayTeam: true, stadium: true }
  })
  return dbMatches.map(formatMatch)
}

export async function getMatchesByStadium(stadiumId: string): Promise<Match[]> {
  const dbMatches = await prisma.match.findMany({
    where: { stadiumId },
    include: { homeTeam: true, awayTeam: true, stadium: true }
  })
  return dbMatches.map(formatMatch)
}

export async function getMatchesByJournee(journee: number): Promise<Match[]> {
  const dbMatches = await prisma.match.findMany({
    where: { journee },
    include: { homeTeam: true, awayTeam: true, stadium: true }
  })
  return dbMatches.map(formatMatch)
}
export async function getAllMatches(): Promise<Match[]> {
  const dbMatches = await prisma.match.findMany({
    include: { homeTeam: true, awayTeam: true, stadium: true },
    orderBy: { date: 'asc' }
  })
  return dbMatches.map(formatMatch)
}
