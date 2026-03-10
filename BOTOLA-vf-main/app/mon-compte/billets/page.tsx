'use client'

import Image from 'next/image'
import { Ticket, Calendar, MapPin, Download } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useReservations } from '@/hooks/use-reservations'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

export default function BilletsPage() {
    const { getAllTickets } = useReservations()
    const tickets = getAllTickets()

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Mes Billets</h2>
                <Badge variant="secondary" className="text-sm">
                    {tickets.length} billet{tickets.length > 1 ? 's' : ''}
                </Badge>
            </div>

            {tickets.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center text-muted-foreground">
                        <Ticket className="h-16 w-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium mb-1">Aucun billet</p>
                        <p className="text-sm">Réservez des billets pour vos matchs préférés.</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4">
                    {tickets.map(({ order, item, ticketIndex }) => {
                        const ticketId = `${order.id}-T${ticketIndex + 1}`
                        const formattedDate = format(new Date(item.match.date), 'EEEE d MMMM yyyy', { locale: fr })

                        return (
                            <Card key={ticketId} className="overflow-hidden">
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
                                            <span className="font-bold text-sm">VS</span>
                                            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white/20">
                                                <Image
                                                    src={item.match.awayTeam.logo}
                                                    alt={item.match.awayTeam.name}
                                                    fill
                                                    className="object-contain p-1"
                                                />
                                            </div>
                                        </div>
                                        <Badge className="bg-white/20 text-white border-0">
                                            {ticketId}
                                        </Badge>
                                    </div>
                                </div>

                                <CardContent className="p-4 space-y-3">
                                    <h3 className="font-bold text-lg">
                                        {item.match.homeTeam.name} vs {item.match.awayTeam.name}
                                    </h3>

                                    <div className="grid grid-cols-2 gap-3 text-sm">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Calendar className="h-4 w-4" />
                                            <span className="capitalize">{formattedDate}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <MapPin className="h-4 w-4" />
                                            <span>{item.match.stadium.name}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                                        <div>
                                            <p className="text-xs text-muted-foreground">Tribune</p>
                                            <p className="font-medium text-sm">{item.sectionName}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-muted-foreground">Heure</p>
                                            <p className="font-medium text-sm">{item.match.time}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-muted-foreground">Prix</p>
                                            <p className="font-medium text-sm">{item.price} MAD</p>
                                        </div>
                                    </div>

                                    {/* QR Code placeholder */}
                                    <div className="flex flex-col items-center py-4 border rounded-lg">
                                        <div className="w-28 h-28 bg-muted rounded flex items-center justify-center mb-3">
                                            <div className="grid grid-cols-5 gap-0.5">
                                                {Array.from({ length: 25 }).map((_, i) => (
                                                    <div
                                                        key={i}
                                                        className={`w-4 h-4 ${Math.random() > 0.5 ? 'bg-foreground' : 'bg-muted'}`}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="text-xs text-muted-foreground mb-2">
                                            Présentez ce QR code à l'entrée
                                        </p>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            id={`download-ticket-${ticketId}`}
                                            onClick={() => {
                                                import('@/lib/generate-ticket-pdf').then(({ generateTicketPDF }) => {
                                                    generateTicketPDF({
                                                        id: ticketId,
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
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            )}
        </div>
    )
}
