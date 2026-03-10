'use client'

import { useState } from 'react'
import { Plus, Pencil, Trash2, Search, MapPin, Users } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { stadiums as initialStadiums } from '@/lib/data/stadiums'

export default function AdminStadesPage() {
    const [search, setSearch] = useState('')

    const filteredStadiums = initialStadiums.filter(stadium =>
        stadium.name.toLowerCase().includes(search.toLowerCase()) ||
        stadium.city.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold">Gestion des Stades</h2>
                    <p className="text-sm text-muted-foreground">{initialStadiums.length} stades enregistrés</p>
                </div>

                <Dialog>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Ajouter un stade
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                        <DialogHeader>
                            <DialogTitle>Nouveau stade</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Nom du stade</Label>
                                <Input placeholder="Ex: Stade Mohammed V" />
                            </div>
                            <div className="space-y-2">
                                <Label>Ville</Label>
                                <Input placeholder="Ex: Casablanca" />
                            </div>
                            <div className="space-y-2">
                                <Label>Capacité</Label>
                                <Input type="number" placeholder="67000" />
                            </div>
                            <div className="space-y-2">
                                <Label>Adresse</Label>
                                <Input placeholder="Adresse complète" />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">Annuler</Button>
                            </DialogClose>
                            <Button>Ajouter le stade</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Search */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Rechercher un stade..."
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
                                <TableHead>Stade</TableHead>
                                <TableHead>Ville</TableHead>
                                <TableHead>Capacité</TableHead>
                                <TableHead>Sections</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredStadiums.map((stadium) => (
                                <TableRow key={stadium.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4 text-muted-foreground" />
                                            <span className="font-medium text-sm">{stadium.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{stadium.city}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1.5 text-sm">
                                            <Users className="h-3.5 w-3.5 text-muted-foreground" />
                                            {stadium.capacity.toLocaleString()}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            {stadium.sections.map((section) => (
                                                <Badge key={section.id} variant="outline" className="text-xs">
                                                    {section.name} ({section.price} MAD)
                                                </Badge>
                                            ))}
                                        </div>
                                    </TableCell>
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
