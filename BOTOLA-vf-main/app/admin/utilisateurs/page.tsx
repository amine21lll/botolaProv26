'use client'

import { useState } from 'react'
import { Search, Shield, UserCheck, Trash2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Mock users data
const mockUsers = [
    { id: '1', name: 'Administrateur', email: 'admin@botola.ma', phone: '+212 6 00 00 00 00', role: 'admin', createdAt: '2024-01-01', orders: 0 },
    { id: '2', name: 'Mohammed Alami', email: 'user@botola.ma', phone: '+212 6 12 34 56 78', role: 'user', createdAt: '2024-06-15', orders: 5 },
    { id: '3', name: 'Youssef Bennani', email: 'youssef.b@gmail.com', phone: '+212 6 23 45 67 89', role: 'user', createdAt: '2024-08-20', orders: 3 },
    { id: '4', name: 'Fatima Zahra', email: 'fatima.z@outlook.com', phone: '+212 6 34 56 78 90', role: 'user', createdAt: '2024-09-10', orders: 8 },
    { id: '5', name: 'Ahmed Tazi', email: 'ahmed.tazi@yahoo.com', phone: '+212 6 45 67 89 01', role: 'user', createdAt: '2024-10-05', orders: 2 },
    { id: '6', name: 'Karim Idrissi', email: 'karim.id@gmail.com', phone: '+212 6 56 78 90 12', role: 'user', createdAt: '2024-11-01', orders: 12 },
    { id: '7', name: 'Sara Moussaoui', email: 'sara.m@hotmail.com', phone: '+212 6 67 89 01 23', role: 'user', createdAt: '2024-12-15', orders: 1 },
    { id: '8', name: 'Omar Fassi', email: 'omar.fassi@gmail.com', phone: '+212 6 78 90 12 34', role: 'user', createdAt: '2025-01-20', orders: 4 },
]

export default function AdminUtilisateursPage() {
    const [search, setSearch] = useState('')

    const filteredUsers = mockUsers.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h2 className="text-2xl font-bold">Gestion des Utilisateurs</h2>
                <p className="text-sm text-muted-foreground">{mockUsers.length} utilisateurs enregistrés</p>
            </div>

            {/* Search */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Rechercher un utilisateur..."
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
                                <TableHead>Utilisateur</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Téléphone</TableHead>
                                <TableHead>Rôle</TableHead>
                                <TableHead>Inscrit le</TableHead>
                                <TableHead>Commandes</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredUsers.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                                                {user.name.charAt(0)}
                                            </div>
                                            <span className="font-medium text-sm">{user.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{user.email}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">{user.phone}</TableCell>
                                    <TableCell>
                                        <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="text-xs">
                                            {user.role === 'admin' ? (
                                                <><Shield className="mr-1 h-3 w-3" />Admin</>
                                            ) : (
                                                <><UserCheck className="mr-1 h-3 w-3" />Utilisateur</>
                                            )}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                        {new Date(user.createdAt).toLocaleDateString('fr-FR')}
                                    </TableCell>
                                    <TableCell className="text-sm font-medium">{user.orders}</TableCell>
                                    <TableCell className="text-right">
                                        {user.role !== 'admin' && (
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        )}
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
