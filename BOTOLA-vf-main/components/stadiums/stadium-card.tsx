'use client'

import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Users } from 'lucide-react'
import { Stadium } from '@/lib/types'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface StadiumCardProps {
  stadium: Stadium
}

export function StadiumCard({ stadium }: StadiumCardProps) {
  const minPrice = Math.min(...stadium.sections.map(s => s.price))
  const maxPrice = Math.max(...stadium.sections.map(s => s.price))
  
  return (
    <Link href={`/stades/${stadium.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="relative h-40 bg-muted">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <div className="text-center text-primary">
                <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <span className="text-sm font-medium opacity-70">{stadium.capacity.toLocaleString()} places</span>
              </div>
            </div>
          </div>
          
          <div className="p-4">
            <h3 className="font-bold text-lg">{stadium.name}</h3>
            
            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{stadium.city}</span>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="text-sm">
                <span className="text-muted-foreground">Prix: </span>
                <span className="font-semibold">{minPrice} - {maxPrice} MAD</span>
              </div>
              <Badge variant="secondary" className="text-xs">
                {stadium.sections.length} tribunes
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
