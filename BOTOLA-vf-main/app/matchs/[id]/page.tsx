import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, MapPin, ArrowLeft } from 'lucide-react'
import { getMatchById, matches } from '@/lib/data/matches'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SeatSelector } from '@/components/matches/seat-selector'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return matches.map((match) => ({
    id: match.id,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const match = getMatchById(id)
  
  if (!match) {
    return { title: 'Match non trouvé' }
  }

  return {
    title: `${match.homeTeam.shortName} vs ${match.awayTeam.shortName}`,
    description: `Réservez vos billets pour ${match.homeTeam.name} contre ${match.awayTeam.name} au ${match.stadium.name}.`,
  }
}

export default async function MatchDetailPage({ params }: PageProps) {
  const { id } = await params
  const match = getMatchById(id)

  if (!match) {
    notFound()
  }

  const formattedDate = format(new Date(match.date), 'EEEE d MMMM yyyy', { locale: fr })

  return (
    <div className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Back Button */}
        <Link href="/matchs" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux matchs
        </Link>

        {/* Match Header */}
        <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-2xl p-6 lg:p-10 mb-8">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Home Team */}
            <div className="flex flex-col items-center text-center flex-1">
              <div className="relative w-28 h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden bg-white/10 p-2">
                <Image
                  src={match.homeTeam.logo}
                  alt={match.homeTeam.name}
                  fill
                  className="object-contain p-3"
                />
              </div>
              <h2 className="mt-4 text-xl lg:text-2xl font-bold">{match.homeTeam.name}</h2>
              <p className="text-primary-foreground/70">{match.homeTeam.city}</p>
            </div>

            {/* Match Info */}
            <div className="flex flex-col items-center text-center gap-4">
              <Badge variant="secondary" className="text-sm px-4 py-1">
                {match.competition} - Journée {match.journee}
              </Badge>
              
              {match.status === 'finished' && match.score ? (
                <div className="text-5xl lg:text-6xl font-bold">
                  {match.score.home} - {match.score.away}
                </div>
              ) : (
                <div className="text-4xl lg:text-5xl font-bold text-secondary">VS</div>
              )}

              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span className="capitalize">{formattedDate}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span>{match.time}</span>
                </div>
              </div>
            </div>

            {/* Away Team */}
            <div className="flex flex-col items-center text-center flex-1">
              <div className="relative w-28 h-28 lg:w-36 lg:h-36 rounded-full overflow-hidden bg-white/10 p-2">
                <Image
                  src={match.awayTeam.logo}
                  alt={match.awayTeam.name}
                  fill
                  className="object-contain p-3"
                />
              </div>
              <h2 className="mt-4 text-xl lg:text-2xl font-bold">{match.awayTeam.name}</h2>
              <p className="text-primary-foreground/70">{match.awayTeam.city}</p>
            </div>
          </div>

          {/* Stadium Info */}
          <div className="mt-8 pt-6 border-t border-primary-foreground/20 flex items-center justify-center gap-2 text-primary-foreground/80">
            <MapPin className="h-5 w-5" />
            <span>{match.stadium.name}, {match.stadium.city}</span>
            <span className="text-primary-foreground/50">•</span>
            <span>{match.stadium.capacity.toLocaleString()} places</span>
          </div>
        </div>

        {/* Seat Selection */}
        {match.status === 'upcoming' ? (
          <SeatSelector match={match} />
        ) : (
          <div className="bg-muted rounded-xl p-8 text-center">
            <h3 className="text-xl font-semibold mb-2">Match terminé</h3>
            <p className="text-muted-foreground">
              Ce match est terminé. Consultez les prochains matchs disponibles.
            </p>
            <Link href="/matchs" className="mt-4 inline-block">
              <Button>Voir les prochains matchs</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
