'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Trash2, Minus, Plus, ShoppingCart, CreditCard, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { useCart } from '@/hooks/use-cart'
import { useAuth } from '@/hooks/use-auth'
import { useReservations } from '@/hooks/use-reservations'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

export default function ReservationPage() {
  const router = useRouter()
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCart()
  const { user } = useAuth()
  const { addReservation } = useReservations()
  const [isProcessing, setIsProcessing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Generate order ID
    const orderId = `BTK-${Date.now()}`

    // Store order data for confirmation page
    const orderData = {
      id: orderId,
      items: items,
      totalPrice: totalPrice,
      customer: formData,
      createdAt: new Date().toISOString()
    }

    sessionStorage.setItem('lastOrder', JSON.stringify(orderData))
    addReservation(orderData)
    clearCart()

    router.push('/reservation/confirmation')
  }

  if (items.length === 0) {
    return (
      <div className="py-8 lg:py-12">
        <div className="mx-auto max-w-3xl px-4 lg:px-8 text-center">
          <ShoppingCart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">Votre panier est vide</h1>
          <p className="text-muted-foreground mb-6">
            Ajoutez des billets pour vos matchs préférés
          </p>
          <Link href="/matchs">
            <Button size="lg">
              Parcourir les matchs
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="py-8 lg:py-12">
      <div className="mx-auto max-w-5xl px-4 lg:px-8">
        {/* Back Button */}
        <Link href="/matchs" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Continuer mes achats
        </Link>

        <h1 className="text-3xl font-bold mb-8">Votre réservation</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const formattedDate = format(new Date(item.match.date), 'd MMM yyyy', { locale: fr })

              return (
                <Card key={`${item.matchId}-${item.sectionId}`}>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {/* Teams Logos */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted">
                          <Image
                            src={item.match.homeTeam.logo}
                            alt={item.match.homeTeam.name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                        <span className="text-xs font-bold text-muted-foreground">VS</span>
                        <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted">
                          <Image
                            src={item.match.awayTeam.logo}
                            alt={item.match.awayTeam.name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                      </div>

                      {/* Match Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">
                          {item.match.homeTeam.shortName} vs {item.match.awayTeam.shortName}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {formattedDate} à {item.match.time}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {item.sectionName}
                        </p>
                        <p className="text-sm font-medium mt-1">
                          {item.price} MAD / billet
                        </p>
                      </div>

                      {/* Quantity & Actions */}
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.matchId, item.sectionId, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.matchId, item.sectionId, item.quantity + 1)}
                            disabled={item.quantity >= 10}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                          onClick={() => removeItem(item.matchId, item.sectionId)}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Supprimer
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Order Summary & Checkout */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Récapitulatif</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Items Summary */}
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={`${item.matchId}-${item.sectionId}`} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.quantity}x {item.match.homeTeam.shortName} vs {item.match.awayTeam.shortName}
                      </span>
                      <span>{(item.price * item.quantity).toLocaleString()} MAD</span>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Total */}
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>{totalPrice.toLocaleString()} MAD</span>
                </div>

                <Separator />

                {/* Checkout Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom complet</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      placeholder="Mohammed Alami"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      placeholder="email@exemple.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      placeholder="+212 6 00 00 00 00"
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isProcessing}>
                    {isProcessing ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Traitement...
                      </>
                    ) : (
                      <>
                        <CreditCard className="mr-2 h-5 w-5" />
                        Payer {totalPrice.toLocaleString()} MAD
                      </>
                    )}
                  </Button>
                </form>

                <p className="text-xs text-muted-foreground text-center">
                  Paiement sécurisé. Vos billets seront envoyés par email.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
