'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Building } from 'lucide-react'
import { Team } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'

interface TeamCardProps {
  team: Team
}

export function TeamCard({ team }: TeamCardProps) {
  return (
    <Link href={`/equipes/${team.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
        <CardContent className="p-0">
          <div 
            className="h-32 flex items-center justify-center relative"
            style={{ 
              background: `linear-gradient(135deg, ${team.colors.primary}20, ${team.colors.secondary}20)` 
            }}
          >
            <div className="absolute inset-0 opacity-10" 
              style={{ backgroundColor: team.colors.primary }} 
            />
            <div className="relative w-20 h-20 rounded-full overflow-hidden bg-white shadow-lg">
              <Image
                src={team.logo}
                alt={team.name}
                fill
                className="object-contain p-2"
              />
            </div>
          </div>
          
          <div className="p-4">
            <h3 className="font-bold text-lg text-center">{team.shortName}</h3>
            <p className="text-sm text-muted-foreground text-center mt-1">{team.name}</p>
            
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{team.city}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Building className="h-4 w-4" />
                <span>Fondé en {team.founded}</span>
              </div>
            </div>

            <div className="mt-4 flex justify-center gap-2">
              <div 
                className="w-6 h-6 rounded-full border-2 border-background shadow"
                style={{ backgroundColor: team.colors.primary }}
                title="Couleur principale"
              />
              <div 
                className="w-6 h-6 rounded-full border-2 border-background shadow"
                style={{ backgroundColor: team.colors.secondary }}
                title="Couleur secondaire"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
