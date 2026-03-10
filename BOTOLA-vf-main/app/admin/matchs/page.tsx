'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus, Pencil, Trash2, Search, Calendar, MapPin } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { getAllMatches } from '@/lib/data/matches'
import { Match } from '@/lib/types'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { useEffect } from 'react'

export default function AdminMatchsPage() {
    const [search, setSearch] = useState('')
    const [matches, setMatches] = useState<Match[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchMatches() {
            const data = await getAllMatches()
            setMatches(data)
            setLoading(false)
        }
        fetchMatches()
    }, [])

    const filteredMatches = matches.filter(match =>
        match.homeTeam.name.toLowerCase().includes(search.toLowerCase()) ||
        match.awayTeam.name.toLowerCase().includes(search.toLowerCase()) ||
        match.stadium.name.toLowerCase().includes(search.toLowerCase())
    )

    if (loading) return <div className="p-8">Chargement des matchs...</div>

    const initialMatches = matches // For the header count

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold">Gestion des Matchs</h2>
                    <p className="text-sm text-muted-foreground">{initialMatches.length} matchs au total</p>
                </div>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Ajouter un match
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>Nouveau match</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Équipe domicile</Label>
                                <Input placeholder="Sélectionner l'équipe" />
                            </div>
                            <div className="space-y-2">
                                <Label>Équipe extérieur</Label>
                                <Input placeholder="Sélectionner l'équipe" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Date</Label>
                                    <Input type="date" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Heure</Label>
                                    <Input type="time" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Stade</Label>
                                <Input placeholder="Sélectionner le stade" />
                            </div>
                            <div className="space-y-2">
                                <Label>Journée</Label>
                                <Input type="number" placeholder="18" />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">Annuler</Button>
                            </DialogClose>
                            <Button>Créer le match</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Search */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Rechercher un match..."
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
                                <TableHead>Match</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Stade</TableHead>
                                <TableHead>Journée</TableHead>
                                <TableHead>Statut</TableHead>
                                <TableHead>Billets dispo.</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredMatches.map((match) => (
                                <TableRow key={match.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <div className="relative w-7 h-7 rounded-full overflow-hidden bg-muted flex-shrink-0">
                                                <Image src={match.homeTeam.logo} alt="" fill className="object-contain p-0.5" />
                                            </div>
                                            <span className="text-sm font-medium">{match.homeTeam.shortName}</span>
                                            <span className="text-xs text-muted-foreground">vs</span>
                                            <span className="text-sm font-medium">{match.awayTeam.shortName}</span>
                                            <div className="relative w-7 h-7 rounded-full overflow-hidden bg-muted flex-shrink-0">
                                                <Image src={match.awayTeam.logo} alt="" fill className="object-contain p-0.5" />
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm">
                                        <div className="flex items-center gap-1.5 text-muted-foreground">
                                            <Calendar className="h-3.5 w-3.5" />
                                            {format(new Date(match.date), 'd MMM yyyy', { locale: fr })} {match.time}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm">
                                        <div className="flex items-center gap-1.5 text-muted-foreground">
                                            <MapPin className="h-3.5 w-3.5" />
                                            {match.stadium.name}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm">J{match.journee}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={match.status === 'upcoming' ? 'default' : match.status === 'live' ? 'destructive' : 'secondary'}
                                            className="text-xs"
                                        >
                                            {match.status === 'upcoming' ? 'À venir' : match.status === 'live' ? 'En direct' : 'Terminé'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm">{match.availableTickets.toLocaleString()}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex items-center justify-end gap-1">
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <Pencil className="h-3.5 w-3.5" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </div>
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
