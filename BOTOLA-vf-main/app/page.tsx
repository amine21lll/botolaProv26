import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Calendar, MapPin, Trophy, Users, Ticket, Shield, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { MatchCard } from '@/components/matches/match-card'
import { TeamCard } from '@/components/teams/team-card'
import { getUpcomingMatches } from '@/lib/data/matches'
import { getAllTeams } from '@/lib/data/teams'

const stats = [
  { icon: Trophy, label: 'Matchs par saison', value: '240+' },
  { icon: Users, label: 'Clubs participants', value: '16' },
  { icon: MapPin, label: 'Stades', value: '12' },
  { icon: Ticket, label: 'Billets vendus', value: '1M+' },
]

const howItWorks = [
  {
    step: 1,
    title: 'Choisissez votre match',
    description: 'Parcourez le calendrier des matchs et sélectionnez la rencontre qui vous intéresse.'
  },
  {
    step: 2,
    title: 'Sélectionnez vos places',
    description: 'Choisissez votre tribune et le nombre de billets souhaités.'
  },
  {
    step: 3,
    title: 'Payez en ligne',
    description: 'Réglez votre commande de manière sécurisée par carte bancaire.'
  },
  {
    step: 4,
    title: 'Recevez vos billets',
    description: 'Téléchargez vos e-billets avec QR code directement sur votre téléphone.'
  },
]

export default async function HomePage() {
  const upcomingMatchesResult = await getUpcomingMatches()
  const upcomingMatches = upcomingMatchesResult.slice(0, 6)
  const featuredMatch = upcomingMatches[0]
  const allTeams = await getAllTeams()
  const popularTeams = allTeams.slice(0, 8)

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-secondary rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <Image
                src="/logos/botola-pro.jpg"
                alt="Botola Pro Inwi"
                width={120}
                height={120}
                className="rounded-xl shadow-2xl"
              />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-balance">
              Vivez la Passion du
              <span className="text-secondary block mt-2">Football Marocain</span>
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
              Réservez vos billets pour tous les matchs de la Botola Pro Inwi. 
              Accédez aux meilleures places dans les plus grands stades du Maroc.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/matchs">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  <Ticket className="mr-2 h-5 w-5" />
                  Voir les matchs
                </Button>
              </Link>
              <Link href="/equipes">
                <Button size="lg" variant="outline" className="text-lg px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  Découvrir les équipes
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-primary-foreground/10 backdrop-blur rounded-xl p-4 text-center">
                <stat.icon className="h-8 w-8 mx-auto mb-2 text-secondary" />
                <div className="text-2xl lg:text-3xl font-bold">{stat.value}</div>
                <div className="text-sm text-primary-foreground/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Match */}
      {featuredMatch && (
        <section className="py-12 lg:py-16 bg-muted/50">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold">Match à la une</h2>
                <p className="text-muted-foreground mt-1">Ne manquez pas cette rencontre</p>
              </div>
            </div>
            <MatchCard match={featuredMatch} variant="featured" />
          </div>
        </section>
      )}

      {/* Upcoming Matches */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold">Prochains matchs</h2>
              <p className="text-muted-foreground mt-1">Réservez vos places dès maintenant</p>
            </div>
            <Link href="/matchs">
              <Button variant="outline">
                Tous les matchs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingMatches.slice(1, 7).map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Teams */}
      <section className="py-12 lg:py-16 bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold">Équipes populaires</h2>
              <p className="text-muted-foreground mt-1">Les clubs de la Botola Pro</p>
            </div>
            <Link href="/equipes">
              <Button variant="outline">
                Toutes les équipes
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {popularTeams.map((team) => (
              <TeamCard key={team.id} team={team} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold">Comment ça marche</h2>
            <p className="text-muted-foreground mt-2">Réservez vos billets en quelques clics</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 lg:py-16 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold">Pourquoi nous choisir</h2>
            <p className="text-primary-foreground/70 mt-2">La billetterie officielle de la Botola Pro</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-primary-foreground/10 border-primary-foreground/20">
              <CardContent className="p-6 text-center">
                <Shield className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-semibold text-lg mb-2 text-primary-foreground">Paiement Sécurisé</h3>
                <p className="text-primary-foreground/70 text-sm">
                  Transactions 100% sécurisées avec cryptage SSL
                </p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground/10 border-primary-foreground/20">
              <CardContent className="p-6 text-center">
                <Ticket className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-semibold text-lg mb-2 text-primary-foreground">E-Billets Instantanés</h3>
                <p className="text-primary-foreground/70 text-sm">
                  Recevez vos billets par email immédiatement
                </p>
              </CardContent>
            </Card>
            <Card className="bg-primary-foreground/10 border-primary-foreground/20">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-12 w-12 mx-auto mb-4 text-secondary" />
                <h3 className="font-semibold text-lg mb-2 text-primary-foreground">Billets Garantis</h3>
                <p className="text-primary-foreground/70 text-sm">
                  Places authentiques garanties par la fédération
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 lg:py-16 bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold">Prêt à vivre l'expérience ?</h2>
          <p className="mt-4 text-secondary-foreground/80 max-w-xl mx-auto">
            Rejoignez des milliers de supporters et réservez vos places pour les prochains matchs de la Botola Pro.
          </p>
          <Link href="/matchs" className="mt-8 inline-block">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8">
              Réserver maintenant
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
