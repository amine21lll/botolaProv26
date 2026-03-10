'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Search, Calendar, Ticket, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useReservations } from '@/hooks/use-reservations'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'

// Mock additional sales for demo
const mockSales = [
    { id: 'BTK-001', customer: 'Ahmed Tazi', email: 'ahmed@mail.com', match: 'WAC vs RCA', section: 'VIP', qty: 2, total: 800, date: '2026-03-01T10:30:00Z', status: 'confirmed' },
    { id: 'BTK-002', customer: 'Sara Moussaoui', email: 'sara@mail.com', match: 'FAR vs FUS', section: 'Tribune Centrale', qty: 4, total: 600, date: '2026-03-02T14:15:00Z', status: 'confirmed' },
    { id: 'BTK-003', customer: 'Karim Idrissi', email: 'karim@mail.com', match: 'RSB vs MAS', section: 'Populaire', qty: 3, total: 225, date: '2026-03-03T09:45:00Z', status: 'confirmed' },
    { id: 'BTK-004', customer: 'Youssef B.', email: 'youssef@mail.com', match: 'WAC vs RCA', section: 'Tribune Latérale', qty: 2, total: 300, date: '2026-03-05T16:20:00Z', status: 'cancelled' },
    { id: 'BTK-005', customer: 'Fatima Z.', email: 'fatima@mail.com', match: 'HUSA vs OCS', section: 'VIP', qty: 1, total: 400, date: '2026-03-06T11:00:00Z', status: 'confirmed' },
    { id: 'BTK-006', customer: 'Omar Fassi', email: 'omar@mail.com', match: 'IRT vs DHJ', section: 'Tribune Centrale', qty: 5, total: 750, date: '2026-03-08T13:00:00Z', status: 'confirmed' },
]

export default function AdminBilletsPage() {
    const { reservations } = useReservations()
    const [search, setSearch] = useState('')

    // Combine mock + real reservations
    const allSales = [
        ...reservations.map(r => ({
            id: r.id,
            customer: r.customer.name,
            email: r.customer.email,
            match: r.items.map(i => `${i.match.homeTeam.shortName} vs ${i.match.awayTeam.shortName}`).join(', '),
            section: r.items.map(i => i.sectionName).join(', '),
            qty: r.items.reduce((s, i) => s + i.quantity, 0),
            total: r.totalPrice,
            date: r.createdAt,
            status: r.status
        })),
        ...mockSales
    ]

    const filteredSales = allSales.filter(sale =>
        sale.customer.toLowerCase().includes(search.toLowerCase()) ||
        sale.id.toLowerCase().includes(search.toLowerCase()) ||
        sale.match.toLowerCase().includes(search.toLowerCase())
    )

    const totalRevenue = allSales.filter(s => s.status === 'confirmed').reduce((sum, s) => sum + s.total, 0)
    const totalTickets = allSales.filter(s => s.status === 'confirmed').reduce((sum, s) => sum + s.qty, 0)

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold">Billets & Ventes</h2>
                <p className="text-sm text-muted-foreground">Suivi des ventes et réservations</p>
            </div>

            {/* Summary Cards */}
            <div className="grid sm:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-5">
                        <p className="text-sm text-muted-foreground">Total ventes</p>
                        <p className="text-2xl font-bold">{allSales.length}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-5">
                        <p className="text-sm text-muted-foreground">Billets vendus</p>
                        <p className="text-2xl font-bold">{totalTickets}</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-5">
                        <p className="text-sm text-muted-foreground">Revenus</p>
                        <p className="text-2xl font-bold">{totalRevenue.toLocaleString()} MAD</p>
                    </CardContent>
                </Card>
            </div>

            {/* Search */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Rechercher une vente..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10"
                />
            </div>

            {/* Table */}
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>N° Commande</TableHead>
                                <TableHead>Client</TableHead>
                                <TableHead>Match</TableHead>
                                <TableHead>Tribune</TableHead>
                                <TableHead>Billets</TableHead>
                                <TableHead>Total</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Statut</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredSales.map((sale) => (
                                <TableRow key={sale.id}>
                                    <TableCell className="font-mono text-sm font-medium">{sale.id}</TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="text-sm font-medium">{sale.customer}</p>
                                            <p className="text-xs text-muted-foreground">{sale.email}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm">{sale.match}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{sale.section}</TableCell>
                                    <TableCell className="text-sm">{sale.qty}</TableCell>
                                    <TableCell className="text-sm font-medium">{sale.total.toLocaleString()} MAD</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                        {format(new Date(sale.date), 'd MMM yyyy', { locale: fr })}
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={sale.status === 'confirmed' ? 'default' : 'destructive'}
                                            className="text-xs"
                                        >
                                            {sale.status === 'confirmed' ? 'Confirmée' : 'Annulée'}
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
