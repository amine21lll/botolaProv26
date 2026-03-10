import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, MapPin, Building, Calendar } from 'lucide-react'
import { teams, getTeamById } from '@/lib/data/teams'
import { getMatchesByTeam } from '@/lib/data/matches'
import { getStadiumById } from '@/lib/data/stadiums'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MatchCard } from '@/components/matches/match-card'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return teams.map((team) => ({
    id: team.id,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const team = getTeamById(id)
  
  if (!team) {
    return { title: 'Équipe non trouvée' }
  }

  return {
    title: team.name,
    description: team.description,
  }
}

export default async function TeamDetailPage({ params }: PageProps) {
  const { id } = await params
  const team = getTeamById(id)

  if (!team) {
    notFound()
  }

  const teamMatches = getMatchesByTeam(team.id)
  const upcomingMatches = teamMatches.filter(m => m.status === 'upcoming').slice(0, 4)
  const stadium = getStadiumById(team.stadium)

  return (
    <div className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Back Button */}
        <Link href="/equipes" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux équipes
        </Link>

        {/* Team Header */}
        <div 
          className="rounded-2xl p-8 lg:p-12 mb-8 relative overflow-hidden"
          style={{ 
            background: `linear-gradient(135deg, ${team.colors.primary}, ${team.colors.primary}dd)` 
          }}
        >
          <div 
            className="absolute inset-0 opacity-10"
            style={{ backgroundColor: team.colors.secondary }}
          />
          
          <div className="relative flex flex-col lg:flex-row items-center gap-8">
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden bg-white shadow-2xl">
              <Image
                src={team.logo}
                alt={team.name}
                fill
                className="object-contain p-4"
              />
            </div>
            
            <div className="text-center lg:text-left text-white">
              <h1 className="text-3xl lg:text-4xl font-bold">{team.name}</h1>
              <p className="text-xl mt-2 opacity-90">{team.shortName}</p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-4">
                <Badge className="bg-white/20 text-white border-white/30">
                  <MapPin className="mr-1 h-3 w-3" />
                  {team.city}
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  <Building className="mr-1 h-3 w-3" />
                  Fondé en {team.founded}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-4">À propos</h2>
                <p className="text-muted-foreground leading-relaxed">{team.description}</p>
              </CardContent>
            </Card>

            {/* Upcoming Matches */}
            {upcomingMatches.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Prochains matchs
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {upcomingMatches.map((match) => (
                    <MatchCard key={match.id} match={match} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Colors */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Couleurs du club</h3>
                <div className="flex gap-4">
                  <div className="flex-1 text-center">
                    <div 
                      className="w-16 h-16 rounded-full mx-auto border-4 border-background shadow-lg"
                      style={{ backgroundColor: team.colors.primary }}
                    />
                    <p className="text-sm text-muted-foreground mt-2">Principale</p>
                  </div>
                  <div className="flex-1 text-center">
                    <div 
                      className="w-16 h-16 rounded-full mx-auto border-4 border-background shadow-lg"
                      style={{ backgroundColor: team.colors.secondary }}
                    />
                    <p className="text-sm text-muted-foreground mt-2">Secondaire</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stadium */}
            {stadium && (
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-4">Stade</h3>
                  <div className="space-y-2">
                    <p className="font-medium">{stadium.name}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {stadium.city}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Capacité: {stadium.capacity.toLocaleString()} places
                    </p>
                    <Link href={`/stades/${stadium.id}`}>
                      <Button variant="outline" size="sm" className="mt-2 w-full">
                        Voir le stade
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
