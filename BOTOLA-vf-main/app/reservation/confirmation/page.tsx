'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, Download, Mail, Ticket, Calendar, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CartItem } from '@/lib/types'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

interface OrderData {
  id: string
  items: CartItem[]
  totalPrice: number
  customer: {
    name: string
    email: string
    phone: string
  }
  createdAt: string
}

export default function ConfirmationPage() {
  const router = useRouter()
  const [order, setOrder] = useState<OrderData | null>(null)

  useEffect(() => {
    const storedOrder = sessionStorage.getItem('lastOrder')
    if (storedOrder) {
      setOrder(JSON.parse(storedOrder))
    } else {
      router.push('/matchs')
    }
  }, [router])

  if (!order) {
    return (
      <div className="py-12 text-center">
        <p>Chargement...</p>
      </div>
    )
  }

  return (
    <div className="py-8 lg:py-12">
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-green-600 mb-2">Réservation confirmée !</h1>
          <p className="text-muted-foreground">
            Merci pour votre commande. Vos billets ont été envoyés à votre adresse email.
          </p>
        </div>

        {/* Order Info */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Numéro de commande</p>
                <p className="font-bold text-lg">{order.id}</p>
              </div>
              <Badge variant="secondary" className="bg-green-100 text-green-700">
                Confirmée
              </Badge>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4" />
              <span>Confirmation envoyée à {order.customer.email}</span>
            </div>
          </CardContent>
        </Card>

        {/* Tickets */}
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Ticket className="h-5 w-5 text-primary" />
          Vos billets
        </h2>

        <div className="space-y-4 mb-8">
          {order.items.map((item, index) => {
            const formattedDate = format(new Date(item.match.date), 'EEEE d MMMM yyyy', { locale: fr })

            return (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white/20">
                          <Image
                            src={item.match.homeTeam.logo}
                            alt={item.match.homeTeam.name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                        <span className="font-bold">VS</span>
                        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white/20">
                          <Image
                            src={item.match.awayTeam.logo}
                            alt={item.match.awayTeam.name}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                      </div>
                      <Badge className="bg-secondary text-secondary-foreground">
                        {item.quantity} billet{item.quantity > 1 ? 's' : ''}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <h3 className="font-bold text-lg">
                      {item.match.homeTeam.name} vs {item.match.awayTeam.name}
                    </h3>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span className="capitalize">{formattedDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{item.match.stadium.name}</span>
                      </div>
                    </div>

                    <div className="bg-muted rounded-lg p-3">
                      <p className="text-sm">
                        <span className="text-muted-foreground">Tribune: </span>
                        <span className="font-medium">{item.sectionName}</span>
                      </p>
                      <p className="text-sm">
                        <span className="text-muted-foreground">Prix unitaire: </span>
                        <span className="font-medium">{item.price} MAD</span>
                      </p>
                    </div>

                    {/* Mock QR Code */}
                    <div className="flex items-center justify-center py-4">
                      <div className="bg-white p-3 rounded-lg shadow-sm border">
                        <div className="w-32 h-32 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0id2hpdGUiLz48cmVjdCB4PSIxMCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIyMCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIzMCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI2MCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI4MCIgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIxMCIgeT0iMjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIzMCIgeT0iMjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI1MCIgeT0iMjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI3MCIgeT0iMjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI4MCIgeT0iMjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIxMCIgeT0iMzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIyMCIgeT0iMzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIzMCIgeT0iMzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI2MCIgeT0iMzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI3MCIgeT0iMzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI4MCIgeT0iMzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI0MCIgeT0iNDAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI1MCIgeT0iNDAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI2MCIgeT0iNDAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIxMCIgeT0iNTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIyMCIgeT0iNTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI1MCIgeT0iNTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI4MCIgeT0iNTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIxMCIgeT0iNjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIzMCIgeT0iNjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI0MCIgeT0iNjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI2MCIgeT0iNjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI3MCIgeT0iNjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI4MCIgeT0iNjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIxMCIgeT0iNzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIyMCIgeT0iNzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIzMCIgeT0iNzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI1MCIgeT0iNzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI2MCIgeT0iNzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI3MCIgeT0iNzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI4MCIgeT0iNzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIxMCIgeT0iODAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI0MCIgeT0iODAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI2MCIgeT0iODAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI4MCIgeT0iODAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48L3N2Zz4=')] bg-contain" />
                      </div>
                    </div>

                    <div className="text-center">
                      <p className="text-xs text-muted-foreground mb-2">
                        Présentez ce QR code à l'entrée du stade
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          import('@/lib/generate-ticket-pdf').then(({ generateTicketPDF }) => {
                            generateTicketPDF({
                              id: `${order.id}-T${index + 1}`,
                              matchTitle: `${item.match.homeTeam.name} vs ${item.match.awayTeam.name}`,
                              date: item.match.date,
                              time: item.match.time,
                              stadium: item.match.stadium.name,
                              section: item.sectionName,
                              customerName: order.customer.name,
                              price: item.price
                            })
                          })
                        }}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Télécharger PDF
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Total */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total payé</span>
              <span className="text-2xl font-bold">{order.totalPrice.toLocaleString()} MAD</span>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/mon-compte/billets">
            <Button variant="outline" className="w-full sm:w-auto">
              Voir mes billets
            </Button>
          </Link>
          <Link href="/matchs">
            <Button className="w-full sm:w-auto">
              Réserver d'autres matchs
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
