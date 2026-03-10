import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, MapPin, Users, Calendar } from 'lucide-react'
import { stadiums, getStadiumById } from '@/lib/data/stadiums'
import { getMatchesByStadium } from '@/lib/data/matches'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MatchCard } from '@/components/matches/match-card'

interface PageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return stadiums.map((stadium) => ({
    id: stadium.id,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const stadium = getStadiumById(id)
  
  if (!stadium) {
    return { title: 'Stade non trouvé' }
  }

  return {
    title: stadium.name,
    description: stadium.description,
  }
}

export default async function StadiumDetailPage({ params }: PageProps) {
  const { id } = await params
  const stadium = getStadiumById(id)

  if (!stadium) {
    notFound()
  }

  const stadiumMatches = getMatchesByStadium(stadium.id)
  const upcomingMatches = stadiumMatches.filter(m => m.status === 'upcoming').slice(0, 4)

  return (
    <div className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Back Button */}
        <Link href="/stades" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux stades
        </Link>

        {/* Stadium Header */}
        <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-2xl p-8 lg:p-12 mb-8">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-3xl lg:text-4xl font-bold">{stadium.name}</h1>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-4">
                <Badge variant="secondary" className="text-sm">
                  <MapPin className="mr-1 h-4 w-4" />
                  {stadium.city}
                </Badge>
                <Badge variant="secondary" className="text-sm">
                  <Users className="mr-1 h-4 w-4" />
                  {stadium.capacity.toLocaleString()} places
                </Badge>
              </div>
              
              <p className="mt-4 text-primary-foreground/80 text-sm">
                {stadium.address}
              </p>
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
                <p className="text-muted-foreground leading-relaxed">{stadium.description}</p>
              </CardContent>
            </Card>

            {/* Upcoming Matches */}
            {upcomingMatches.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  Prochains matchs dans ce stade
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {upcomingMatches.map((match) => (
                    <MatchCard key={match.id} match={match} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Sections */}
          <div>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Tribunes et tarifs</h3>
                <div className="space-y-3">
                  {stadium.sections.map((section) => (
                    <div 
                      key={section.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted"
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: section.color }}
                        />
                        <div>
                          <p className="font-medium text-sm">{section.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {section.capacity.toLocaleString()} places
                          </p>
                        </div>
                      </div>
                      <Badge variant="secondary">
                        {section.price} MAD
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
