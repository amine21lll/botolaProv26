'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, MapPin, Ticket } from 'lucide-react'
import { Match } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface MatchCardProps {
  match: Match
  variant?: 'default' | 'compact' | 'featured'
}

export function MatchCard({ match, variant = 'default' }: MatchCardProps) {
  const formattedDate = format(new Date(match.date), 'd MMMM yyyy', { locale: fr })
  const minPrice = Math.min(...match.stadium.sections.map(s => s.price))
  
  if (variant === 'featured') {
    return (
      <Card className="overflow-hidden bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <CardContent className="p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            {/* Home Team */}
            <div className="flex flex-col items-center text-center flex-1">
              <div className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden bg-white/10 p-2">
                <Image
                  src={match.homeTeam.logo}
                  alt={match.homeTeam.name}
                  fill
                  className="object-contain p-2"
                />
              </div>
              <h3 className="mt-3 text-lg lg:text-xl font-bold">{match.homeTeam.shortName}</h3>
              <p className="text-sm text-primary-foreground/70">{match.homeTeam.city}</p>
            </div>

            {/* Match Info */}
            <div className="flex flex-col items-center text-center gap-3 py-4">
              <Badge variant="secondary" className="text-xs">
                Journée {match.journee}
              </Badge>
              {match.status === 'finished' && match.score ? (
                <div className="text-4xl lg:text-5xl font-bold">
                  {match.score.home} - {match.score.away}
                </div>
              ) : (
                <div className="text-3xl lg:text-4xl font-bold text-secondary">VS</div>
              )}
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4" />
                <span>{match.time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <MapPin className="h-4 w-4" />
                <span>{match.stadium.name}</span>
              </div>
              {match.status === 'upcoming' && (
                <Link href={`/matchs/${match.id}`} className="mt-2">
                  <Button variant="secondary" size="lg">
                    <Ticket className="mr-2 h-5 w-5" />
                    Réserver - dès {minPrice} MAD
                  </Button>
                </Link>
              )}
            </div>

            {/* Away Team */}
            <div className="flex flex-col items-center text-center flex-1">
              <div className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden bg-white/10 p-2">
                <Image
                  src={match.awayTeam.logo}
                  alt={match.awayTeam.name}
                  fill
                  className="object-contain p-2"
                />
              </div>
              <h3 className="mt-3 text-lg lg:text-xl font-bold">{match.awayTeam.shortName}</h3>
              <p className="text-sm text-primary-foreground/70">{match.awayTeam.city}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (variant === 'compact') {
    return (
      <Link href={`/matchs/${match.id}`}>
        <Card className="hover:shadow-lg transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1">
                <div className="relative w-10 h-10">
                  <Image
                    src={match.homeTeam.logo}
                    alt={match.homeTeam.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="font-medium text-sm">{match.homeTeam.shortName}</span>
              </div>
              
              <div className="text-center px-4">
                {match.status === 'finished' && match.score ? (
                  <span className="font-bold">{match.score.home} - {match.score.away}</span>
                ) : (
                  <span className="text-xs text-muted-foreground">{match.time}</span>
                )}
              </div>
              
              <div className="flex items-center gap-3 flex-1 justify-end">
                <span className="font-medium text-sm">{match.awayTeam.shortName}</span>
                <div className="relative w-10 h-10">
                  <Image
                    src={match.awayTeam.logo}
                    alt={match.awayTeam.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    )
  }

  // Default variant
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardContent className="p-0">
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-4 border-b">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-xs">
              Journée {match.journee}
            </Badge>
            <span className="text-xs text-muted-foreground">{match.competition}</span>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center justify-between gap-4">
            {/* Home Team */}
            <div className="flex flex-col items-center text-center flex-1">
              <div className="relative w-16 h-16 rounded-full overflow-hidden bg-muted p-1">
                <Image
                  src={match.homeTeam.logo}
                  alt={match.homeTeam.name}
                  fill
                  className="object-contain p-1"
                />
              </div>
              <h4 className="mt-2 font-semibold text-sm">{match.homeTeam.shortName}</h4>
            </div>

            {/* Score/VS */}
            <div className="flex flex-col items-center gap-2">
              {match.status === 'finished' && match.score ? (
                <span className="text-2xl font-bold">{match.score.home} - {match.score.away}</span>
              ) : (
                <span className="text-xl font-bold text-primary">VS</span>
              )}
              <div className="text-xs text-muted-foreground text-center">
                <div>{formattedDate}</div>
                <div>{match.time}</div>
              </div>
            </div>

            {/* Away Team */}
            <div className="flex flex-col items-center text-center flex-1">
              <div className="relative w-16 h-16 rounded-full overflow-hidden bg-muted p-1">
                <Image
                  src={match.awayTeam.logo}
                  alt={match.awayTeam.name}
                  fill
                  className="object-contain p-1"
                />
              </div>
              <h4 className="mt-2 font-semibold text-sm">{match.awayTeam.shortName}</h4>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t flex items-center justify-between">
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{match.stadium.name}</span>
            </div>
            {match.status === 'upcoming' && (
              <Link href={`/matchs/${match.id}`}>
                <Button size="sm">
                  Dès {minPrice} MAD
                </Button>
              </Link>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
