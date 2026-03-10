import { Metadata } from 'next'
import { TeamCard } from '@/components/teams/team-card'
import { getAllTeams } from '@/lib/data/teams'

export const metadata: Metadata = {
  title: 'Équipes',
  description: 'Découvrez les 16 équipes de la Botola Pro Inwi. Consultez les informations et les matchs de chaque club.',
}

export default async function EquipesPage() {
  const teams = await getAllTeams()
  return (
    <div className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold">Équipes</h1>
          <p className="text-muted-foreground mt-2">
            Les 16 clubs de la Botola Pro Inwi
          </p>
        </div>

        {/* Teams Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {teams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      </div>
    </div>
  )
}
