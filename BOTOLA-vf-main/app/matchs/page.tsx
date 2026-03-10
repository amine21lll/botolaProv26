import { Metadata } from 'next'
import { Calendar, Filter } from 'lucide-react'
import { MatchCard } from '@/components/matches/match-card'
import { getAllMatches } from '@/lib/data/matches'
import { Badge } from '@/components/ui/badge'
import { Match } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Matchs',
  description: 'Tous les matchs de la Botola Pro Inwi. Réservez vos billets pour les prochaines rencontres.',
}

export default async function MatchsPage() {
  const matches = await getAllMatches()
  const upcomingMatches = matches.filter(m => m.status === 'upcoming').sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  const finishedMatches = matches.filter(m => m.status === 'finished').sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  
  // Group upcoming matches by journee
  const matchesByJournee = upcomingMatches.reduce((acc, match) => {
    if (!acc[match.journee]) {
      acc[match.journee] = []
    }
    acc[match.journee].push(match)
    return acc
  }, {} as Record<number, Match[]>)

  const journees = Object.keys(matchesByJournee).map(Number).sort((a, b) => a - b)

  return (
    <div className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold">Matchs</h1>
          <p className="text-muted-foreground mt-2">
            Retrouvez tous les matchs de la Botola Pro Inwi
          </p>
        </div>

        {/* Upcoming Matches by Journee */}
        <div className="space-y-12">
          {journees.map((journee) => (
            <section key={journee}>
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="h-5 w-5 text-primary" />
                <h2 className="text-xl lg:text-2xl font-bold">
                  Journée {journee}
                </h2>
                <Badge variant="secondary">
                  {matchesByJournee[journee].length} matchs
                </Badge>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matchesByJournee[journee].map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Past Matches */}
        {finishedMatches.length > 0 && (
          <section className="mt-16">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-xl lg:text-2xl font-bold text-muted-foreground">
                Matchs terminés
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {finishedMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
