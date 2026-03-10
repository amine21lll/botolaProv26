import { Metadata } from 'next'
import { StadiumCard } from '@/components/stadiums/stadium-card'
import { getAllStadiums } from '@/lib/data/stadiums'

export const metadata: Metadata = {
  title: 'Stades',
  description: 'Découvrez les stades de la Botola Pro Inwi. Consultez les informations et les matchs de chaque enceinte.',
}

export default async function StadesPage() {
  const stadiumsResult = await getAllStadiums()
  // Sort stadiums by capacity
  const sortedStadiums = [...stadiumsResult].sort((a, b) => b.capacity - a.capacity)

  return (
    <div className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold">Stades</h1>
          <p className="text-muted-foreground mt-2">
            Les enceintes de la Botola Pro Inwi
          </p>
        </div>

        {/* Stadiums Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedStadiums.map((stadium) => (
            <StadiumCard key={stadium.id} stadium={stadium} />
          ))}
        </div>
      </div>
    </div>
  )
}
