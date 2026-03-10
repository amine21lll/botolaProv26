'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Ticket, Calendar, CreditCard, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/hooks/use-auth'
import { useReservations } from '@/hooks/use-reservations'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

export default function MonComptePage() {
    const { user } = useAuth()
    const { reservations, getAllTickets } = useReservations()

    const tickets = getAllTickets()
    const totalSpent = reservations
        .filter(r => r.status === 'confirmed')
        .reduce((sum, r) => sum + r.totalPrice, 0)

    return (
        <div className="space-y-8">
            {/* Welcome */}
            <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground">
                <h2 className="text-2xl font-bold mb-1">Bienvenue, {user?.name} 👋</h2>
                <p className="text-primary-foreground/80">
                    Gérez vos billets et réservations depuis votre espace personnel.
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid sm:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Ticket className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{tickets.length}</p>
                                <p className="text-xs text-muted-foreground">Billets achetés</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                                <Calendar className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{reservations.length}</p>
                                <p className="text-xs text-muted-foreground">Réservations</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                                <CreditCard className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{totalSpent.toLocaleString()} MAD</p>
                                <p className="text-xs text-muted-foreground">Total dépensé</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Reservations */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg">Réservations récentes</CardTitle>
                    <Link href="/mon-compte/reservations">
                        <Button variant="ghost" size="sm">
                            Voir tout <ArrowRight className="ml-1 h-4 w-4" />
                        </Button>
                    </Link>
                </CardHeader>
                <CardContent>
                    {reservations.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            <Ticket className="h-12 w-12 mx-auto mb-3 opacity-50" />
                            <p>Aucune réservation pour le moment.</p>
                            <Link href="/matchs">
                                <Button variant="link" className="mt-2">Parcourir les matchs</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {reservations.slice(0, 3).map((reservation) => (
                                <div key={reservation.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                    <div className="flex items-center gap-3">
                                        <div className="flex -space-x-2">
                                            {reservation.items.slice(0, 2).map((item, i) => (
                                                <div key={i} className="relative w-8 h-8 rounded-full overflow-hidden bg-white border-2 border-background">
                                                    <Image
                                                        src={item.match.homeTeam.logo}
                                                        alt={item.match.homeTeam.name}
                                                        fill
                                                        className="object-contain p-0.5"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">
                                                {reservation.items.map(i => `${i.match.homeTeam.shortName} vs ${i.match.awayTeam.shortName}`).join(', ')}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {format(new Date(reservation.createdAt), 'd MMM yyyy HH:mm', { locale: fr })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-bold">{reservation.totalPrice.toLocaleString()} MAD</p>
                                        <Badge variant={reservation.status === 'confirmed' ? 'default' : 'destructive'} className="text-xs">
                                            {reservation.status === 'confirmed' ? 'Confirmée' : 'Annulée'}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
