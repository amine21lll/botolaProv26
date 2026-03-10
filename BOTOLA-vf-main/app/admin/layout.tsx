'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
    LayoutDashboard, Trophy, MapPin, Users, Ticket,
    LogOut, Menu, X, ChevronRight
} from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const adminLinks = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Matchs', href: '/admin/matchs', icon: Trophy },
    { name: 'Équipes', href: '/admin/equipes', icon: Users },
    { name: 'Stades', href: '/admin/stades', icon: MapPin },
    { name: 'Utilisateurs', href: '/admin/utilisateurs', icon: Users },
    { name: 'Billets & Ventes', href: '/admin/billets', icon: Ticket },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, isLoading, isAdmin, logout } = useAuth()
    const router = useRouter()
    const pathname = usePathname()
    const [sidebarOpen, setSidebarOpen] = useState(false)

    useEffect(() => {
        if (!isLoading && (!user || !isAdmin)) {
            router.push('/connexion')
        }
    }, [user, isLoading, isAdmin, router])

    if (isLoading || !user || !isAdmin) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-muted/30 flex">
            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-64 bg-[#0f172a] text-white transform transition-transform duration-300 lg:translate-x-0 lg:static lg:inset-auto",
                sidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                {/* Logo */}
                <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
                    <Image
                        src="/logos/botola-logo.png"
                        alt="Botola Pro"
                        width={40}
                        height={40}
                        className="rounded-lg object-contain bg-white"
                    />
                    <div>
                        <span className="font-bold text-sm">Botola Ticket</span>
                        <span className="block text-xs text-white/50">Administration</span>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="ml-auto lg:hidden text-white hover:bg-white/10"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                {/* Navigation */}
                <nav className="px-3 py-4 space-y-1">
                    {adminLinks.map((link) => {
                        const Icon = link.icon
                        const isActive = pathname === link.href
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setSidebarOpen(false)}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                                    isActive
                                        ? "bg-primary text-white"
                                        : "text-white/60 hover:bg-white/10 hover:text-white"
                                )}
                            >
                                <Icon className="h-4 w-4" />
                                {link.name}
                                {isActive && <ChevronRight className="h-4 w-4 ml-auto" />}
                            </Link>
                        )
                    })}
                </nav>

                {/* Bottom section */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-xs font-bold">
                            {user.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{user.name}</p>
                            <p className="text-xs text-white/50 truncate">{user.email}</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Link href="/" className="flex-1">
                            <Button variant="ghost" size="sm" className="w-full text-white/60 hover:text-white hover:bg-white/10 text-xs">
                                Voir le site
                            </Button>
                        </Link>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            onClick={logout}
                        >
                            <LogOut className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Main Content */}
            <div className="flex-1 min-w-0">
                {/* Top Bar */}
                <header className="sticky top-0 z-30 bg-white border-b px-4 lg:px-8 py-3 flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu className="h-5 w-5" />
                    </Button>
                    <h1 className="text-lg font-bold">
                        {adminLinks.find(l => l.href === pathname)?.name || 'Administration'}
                    </h1>
                </header>

                {/* Page Content */}
                <main className="p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    )
}
