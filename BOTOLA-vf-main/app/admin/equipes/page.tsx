'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Plus, Pencil, Trash2, Search } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { teams as initialTeams } from '@/lib/data/teams'

export default function AdminEquipesPage() {
    const [search, setSearch] = useState('')

    const filteredTeams = initialTeams.filter(team =>
        team.name.toLowerCase().includes(search.toLowerCase()) ||
        team.city.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold">Gestion des Équipes</h2>
                    <p className="text-sm text-muted-foreground">{initialTeams.length} équipes de la Botola Pro</p>
                </div>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Ajouter une équipe
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>Nouvelle équipe</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Nom du club</Label>
                                <Input placeholder="Ex: Wydad Athletic Club" />
                            </div>
                            <div className="space-y-2">
                                <Label>Nom court</Label>
                                <Input placeholder="Ex: WAC" />
                            </div>
                            <div className="space-y-2">
                                <Label>Ville</Label>
                                <Input placeholder="Ex: Casablanca" />
                            </div>
                            <div className="space-y-2">
                                <Label>Stade</Label>
                                <Input placeholder="Ex: Stade Mohammed V" />
                            </div>
                            <div className="space-y-2">
                                <Label>Année de fondation</Label>
                                <Input type="number" placeholder="1937" />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">Annuler</Button>
                            </DialogClose>
                            <Button>Ajouter l'équipe</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Search */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Rechercher une équipe..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10"
                />
            </div>

            {/* Teams Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredTeams.map((team) => (
                    <Card key={team.id} className="group relative overflow-hidden hover:shadow-lg transition-shadow">
                        <CardContent className="p-5">
                            <div className="flex items-start justify-between mb-4">
                                <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                                    <Image
                                        src={team.logo}
                                        alt={team.name}
                                        fill
                                        className="object-contain p-2"
                                    />
                                </div>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="ghost" size="icon" className="h-7 w-7">
                                        <Pencil className="h-3 w-3" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive">
                                        <Trash2 className="h-3 w-3" />
                                    </Button>
                                </div>
                            </div>

                            <h3 className="font-bold text-sm mb-1 truncate">{team.name}</h3>
                            <p className="text-xs text-muted-foreground mb-2">{team.city}</p>

                            <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="text-xs">
                                    {team.shortName}
                                </Badge>
                                <span className="text-xs text-muted-foreground">Fondé en {team.founded}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
