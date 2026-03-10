'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { Ticket, History, User, LayoutDashboard, ArrowLeft } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'

const sidebarLinks = [
    { name: 'Vue d\'ensemble', href: '/mon-compte', icon: LayoutDashboard },
    { name: 'Mes billets', href: '/mon-compte/billets', icon: Ticket },
    { name: 'Réservations', href: '/mon-compte/reservations', icon: History },
    { name: 'Mon profil', href: '/mon-compte/profil', icon: User },
]

export default function MonCompteLayout({ children }: { children: React.ReactNode }) {
    const { user, isLoading } = useAuth()
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        if (!isLoading && !user) {
            router.push('/connexion')
        }
    }, [user, isLoading, router])

    if (isLoading || !user) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        )
    }

    return (
        <div className="py-8 lg:py-12">
            <div className="mx-auto max-w-7xl px-4 lg:px-8">
                <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 text-sm">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Retour à l'accueil
                </Link>

                <h1 className="text-3xl font-bold mb-8">Mon Compte</h1>

                <div className="grid lg:grid-cols-[250px_1fr] gap-8">
                    {/* Sidebar */}
                    <aside className="space-y-1">
                        {sidebarLinks.map((link) => {
                            const Icon = link.icon
                            const isActive = pathname === link.href
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                                        isActive
                                            ? "bg-primary text-primary-foreground shadow-md"
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    )}
                                >
                                    <Icon className="h-4 w-4" />
                                    {link.name}
                                </Link>
                            )
                        })}
                    </aside>

                    {/* Main Content */}
                    <main className="min-w-0">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    )
}
