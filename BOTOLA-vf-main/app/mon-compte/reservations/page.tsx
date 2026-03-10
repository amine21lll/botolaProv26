'use client'

import { History, Eye } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useReservations } from '@/hooks/use-reservations'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

export default function ReservationsPage() {
    const { reservations, cancelReservation } = useReservations()

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">Mes Réservations</h2>
                <Badge variant="secondary" className="text-sm">
                    {reservations.length} réservation{reservations.length > 1 ? 's' : ''}
                </Badge>
            </div>

            {reservations.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center text-muted-foreground">
                        <History className="h-16 w-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium mb-1">Aucune réservation</p>
                        <p className="text-sm">Votre historique de réservations apparaîtra ici.</p>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>N° Commande</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Match(s)</TableHead>
                                    <TableHead>Billets</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Statut</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {reservations.map((reservation) => {
                                    const totalTickets = reservation.items.reduce((sum, item) => sum + item.quantity, 0)

                                    return (
                                        <TableRow key={reservation.id}>
                                            <TableCell className="font-mono text-sm font-medium">
                                                {reservation.id}
                                            </TableCell>
                                            <TableCell className="text-sm">
                                                {format(new Date(reservation.createdAt), 'd MMM yyyy HH:mm', { locale: fr })}
                                            </TableCell>
                                            <TableCell className="text-sm max-w-[200px] truncate">
                                                {reservation.items.map(i =>
                                                    `${i.match.homeTeam.shortName} vs ${i.match.awayTeam.shortName}`
                                                ).join(', ')}
                                            </TableCell>
                                            <TableCell className="text-sm">
                                                {totalTickets}
                                            </TableCell>
                                            <TableCell className="text-sm font-medium">
                                                {reservation.totalPrice.toLocaleString()} MAD
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={reservation.status === 'confirmed' ? 'default' : 'destructive'}
                                                    className="text-xs"
                                                >
                                                    {reservation.status === 'confirmed' ? 'Confirmée' : 'Annulée'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                {reservation.status === 'confirmed' && (
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-destructive hover:text-destructive text-xs"
                                                        onClick={() => cancelReservation(reservation.id)}
                                                    >
                                                        Annuler
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
