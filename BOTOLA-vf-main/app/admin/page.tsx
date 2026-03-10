'use client'

import { Ticket, Users, Trophy, DollarSign, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useReservations } from '@/hooks/use-reservations'
import { matches } from '@/lib/data/matches'
import { teams } from '@/lib/data/teams'
import { stadiums } from '@/lib/data/stadiums'
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts'

const COLORS = ['#00A651', '#1E88E5', '#FF3B5C', '#FFC107', '#9C27B0', '#00BCD4']

export default function AdminDashboard() {
    const { reservations } = useReservations()

    const confirmedReservations = reservations.filter(r => r.status === 'confirmed')
    const totalRevenue = confirmedReservations.reduce((sum, r) => sum + r.totalPrice, 0)
    const totalTicketsSold = confirmedReservations.reduce(
        (sum, r) => sum + r.items.reduce((s, i) => s + i.quantity, 0), 0
    )
    const upcomingMatches = matches.filter(m => m.status === 'upcoming').length

    // Mock analytics data for charts
    const salesByMonth = [
        { name: 'Jan', billets: 120, revenus: 48000 },
        { name: 'Fév', billets: 180, revenus: 72000 },
        { name: 'Mar', billets: 250 + totalTicketsSold, revenus: 100000 + totalRevenue },
        { name: 'Avr', billets: 0, revenus: 0 },
    ]

    const matchPopularity = [
        { name: 'WAC vs RCA', billets: 850 },
        { name: 'FAR vs FUS', billets: 620 },
        { name: 'RSB vs MAS', billets: 480 },
        { name: 'HUSA vs OCS', billets: 350 },
        { name: 'IRT vs DHJ', billets: 290 },
    ]

    const sectionDistribution = [
        { name: 'VIP', value: 15 },
        { name: 'Tribune Centrale', value: 30 },
        { name: 'Tribune Latérale', value: 25 },
        { name: 'Virage (Populaire)', value: 30 },
    ]

    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Revenus totaux</p>
                                <p className="text-2xl font-bold">{(totalRevenue + 220000).toLocaleString()} MAD</p>
                                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                                    <TrendingUp className="h-3 w-3" /> +12.5%
                                </p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
                                <DollarSign className="h-6 w-6 text-green-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Billets vendus</p>
                                <p className="text-2xl font-bold">{(totalTicketsSold + 550).toLocaleString()}</p>
                                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                                    <TrendingUp className="h-3 w-3" /> +8.2%
                                </p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-blue-100 flex items-center justify-center">
                                <Ticket className="h-6 w-6 text-blue-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Matchs actifs</p>
                                <p className="text-2xl font-bold">{upcomingMatches}</p>
                                <p className="text-xs text-muted-foreground mt-1">{matches.length} total</p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-purple-100 flex items-center justify-center">
                                <Trophy className="h-6 w-6 text-purple-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Utilisateurs</p>
                                <p className="text-2xl font-bold">1,247</p>
                                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                                    <TrendingUp className="h-3 w-3" /> +5.1%
                                </p>
                            </div>
                            <div className="h-12 w-12 rounded-xl bg-orange-100 flex items-center justify-center">
                                <Users className="h-6 w-6 text-orange-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Sales Over Time */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Ventes par mois</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={salesByMonth}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                    <XAxis dataKey="name" fontSize={12} />
                                    <YAxis fontSize={12} />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="billets" stroke="#00A651" strokeWidth={2} name="Billets" />
                                    <Line type="monotone" dataKey="revenus" stroke="#1E88E5" strokeWidth={2} name="Revenus (MAD)" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Popular Matches */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Matchs les plus populaires</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={matchPopularity} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                    <XAxis type="number" fontSize={12} />
                                    <YAxis type="category" dataKey="name" fontSize={12} width={100} />
                                    <Tooltip />
                                    <Bar dataKey="billets" fill="#00A651" radius={[0, 4, 4, 0]} name="Billets vendus" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Section Distribution */}
            <div className="grid lg:grid-cols-3 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Distribution par tribune</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[250px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={sectionDistribution}
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={80}
                                        dataKey="value"
                                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    >
                                        {sectionDistribution.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-base">Résumé rapide</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid sm:grid-cols-3 gap-4">
                            <div className="p-4 rounded-xl bg-muted/50 text-center">
                                <p className="text-3xl font-bold text-primary">{teams.length}</p>
                                <p className="text-sm text-muted-foreground">Équipes</p>
                            </div>
                            <div className="p-4 rounded-xl bg-muted/50 text-center">
                                <p className="text-3xl font-bold text-blue-600">{stadiums.length}</p>
                                <p className="text-sm text-muted-foreground">Stades</p>
                            </div>
                            <div className="p-4 rounded-xl bg-muted/50 text-center">
                                <p className="text-3xl font-bold text-purple-600">{confirmedReservations.length + 48}</p>
                                <p className="text-sm text-muted-foreground">Réservations</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
