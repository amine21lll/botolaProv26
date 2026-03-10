'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Minus, Plus, ShoppingCart, Users, Check } from 'lucide-react'
import { Match } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useCart } from '@/hooks/use-cart'
import { cn } from '@/lib/utils'

interface SeatSelectorProps {
  match: Match
}

export function SeatSelector({ match }: SeatSelectorProps) {
  const router = useRouter()
  const { addItem } = useCart()
  const [selectedSection, setSelectedSection] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const selectedSectionData = match.stadium.sections.find(s => s.id === selectedSection)

  const handleAddToCart = () => {
    if (!selectedSectionData) return

    addItem(
      match,
      selectedSectionData.id,
      selectedSectionData.name,
      quantity,
      selectedSectionData.price
    )
    
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      router.push('/reservation')
    }, 1000)
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Stadium Map */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Sélectionnez votre tribune</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Stadium Visualization */}
            <div className="relative aspect-[4/3] bg-gradient-to-b from-green-800 to-green-600 rounded-xl overflow-hidden">
              {/* Field */}
              <div className="absolute inset-[15%] border-2 border-white/50 rounded-lg">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 border-2 border-white/50 rounded-full" />
                </div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[15%] h-[40%] border-2 border-white/50 border-l-0" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[15%] h-[40%] border-2 border-white/50 border-r-0" />
              </div>

              {/* Sections */}
              {match.stadium.sections.map((section) => {
                const positions: Record<string, string> = {
                  'tribune-honneur': 'top-2 left-1/2 -translate-x-1/2 w-[40%]',
                  'tribune-presidentielle': 'top-2 left-1/2 -translate-x-1/2 w-[35%] mt-8',
                  'tribune-couverte': 'top-2 left-1/2 -translate-x-1/2 w-[50%]',
                  'tribune-est': 'right-2 top-1/2 -translate-y-1/2 h-[50%] w-[10%]',
                  'tribune-ouest': 'left-2 top-1/2 -translate-y-1/2 h-[50%] w-[10%]',
                  'virage-nord': 'top-2 right-4 w-[20%]',
                  'virage-sud': 'bottom-2 left-1/2 -translate-x-1/2 w-[40%]',
                }

                return (
                  <button
                    key={section.id}
                    onClick={() => setSelectedSection(section.id)}
                    disabled={section.available === 0}
                    className={cn(
                      'absolute px-2 py-1 rounded text-xs font-medium transition-all',
                      positions[section.id] || 'bottom-2 right-4',
                      selectedSection === section.id
                        ? 'ring-2 ring-white scale-105'
                        : 'hover:scale-105',
                      section.available === 0 && 'opacity-50 cursor-not-allowed'
                    )}
                    style={{ 
                      backgroundColor: section.color,
                      color: 'white',
                      textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                    }}
                  >
                    {section.name.replace('Tribune ', '').replace('Virage ', '')}
                  </button>
                )
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 flex flex-wrap gap-3">
              {match.stadium.sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setSelectedSection(section.id)}
                  disabled={section.available === 0}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg border transition-all',
                    selectedSection === section.id
                      ? 'border-primary bg-primary/5 ring-2 ring-primary'
                      : 'border-border hover:border-primary/50',
                    section.available === 0 && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: section.color }}
                  />
                  <span className="text-sm font-medium">{section.name}</span>
                  <span className="text-sm text-muted-foreground">{section.price} MAD</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Booking Panel */}
      <div>
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle>Votre réservation</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {selectedSectionData ? (
              <>
                {/* Selected Section */}
                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{selectedSectionData.name}</span>
                    <Badge style={{ backgroundColor: selectedSectionData.color, color: 'white' }}>
                      {selectedSectionData.price} MAD
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{selectedSectionData.available} places disponibles</span>
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Nombre de billets</label>
                  <div className="flex items-center gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.min(10, quantity + 1))}
                      disabled={quantity >= 10 || quantity >= selectedSectionData.available}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Maximum 10 billets par commande</p>
                </div>

                {/* Total */}
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-muted-foreground">Total</span>
                    <span className="text-2xl font-bold">
                      {(selectedSectionData.price * quantity).toLocaleString()} MAD
                    </span>
                  </div>
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={added}
                  >
                    {added ? (
                      <>
                        <Check className="mr-2 h-5 w-5" />
                        Ajouté au panier
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Ajouter au panier
                      </>
                    )}
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Sélectionnez une tribune pour commencer</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
