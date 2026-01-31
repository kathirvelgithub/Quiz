"use client";

import React from 'react';
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bug, ChevronDown, FileText, Home, LogOut, Medal, Users } from "lucide-react";
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const auth = useAuth();
    const { user, isUserLoading } = useUser();

    React.useEffect(() => {
        if (!isUserLoading && !user) {
            router.replace('/login');
        }
        // In a real app, you'd also check for admin role here.
    }, [isUserLoading, user, router]);

    const getPageTitle = () => {
        if (pathname === '/admin') return 'Admin Dashboard';
        if (pathname === '/admin/participants') return 'Participants';
        if (pathname === '/admin/questions') return 'Questions';
        if (pathname === '/admin/submissions') return 'Submissions';
        return 'Admin';
    }

    const handleLogout = async () => {
        await signOut(auth);
        router.push('/login');
    };

     if (isUserLoading) {
        return (
             <div className="flex h-screen w-full items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Bug className="h-12 w-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">Loading Admin Portal...</p>
                </div>
            </div>
        )
    }

    return (
        <SidebarProvider>
            <div className="flex min-h-screen">
                <Sidebar collapsible="icon">
                    <SidebarHeader>
                        <Link href="/admin" className="flex items-center gap-2">
                           <Bug className="size-6 text-primary" />
                           <span className="font-headline font-semibold text-lg">Debug Master - Admin</span>
                        </Link>
                    </SidebarHeader>
                    <SidebarContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild isActive={pathname === '/admin'}>
                                    <Link href="/admin"><Home />Dashboard</Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                             <SidebarMenuItem>
                                <SidebarMenuButton asChild isActive={pathname === '/admin/participants'}>
                                    <Link href="/admin/participants"><Users />Participants</Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild isActive={pathname === '/admin/questions'}>
                                    <Link href="/admin/questions"><FileText />Questions</Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild isActive={pathname === '/admin/submissions'}>
                                    <Link href="/admin/submissions"><Medal />Submissions</Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarContent>
                    <SidebarFooter>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="w-full justify-start gap-2 px-2">
                                     <Avatar className="h-8 w-8">
                                        <AvatarFallback>{user?.email?.charAt(0).toUpperCase() || 'A'}</AvatarFallback>
                                    </Avatar>
                                    <div className="text-left">
                                        <p className="text-sm font-medium truncate">{user?.displayName || 'Admin User'}</p>
                                        <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                                    </div>
                                    <ChevronDown className="ml-auto size-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56 mb-2">
                                <DropdownMenuItem onClick={handleLogout}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    <span>Log out</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarFooter>
                </Sidebar>
                <div className="flex-1 flex flex-col">
                    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-sm">
                        <div className="container mx-auto px-4 sm:px-8 flex h-16 items-center">
                            <SidebarTrigger className="md:hidden mr-4" />
                            <h1 className="font-headline text-xl font-semibold">
                                {getPageTitle()}
                            </h1>
                        </div>
                    </header>
                    <main className="flex-1 p-4 sm:p-8 bg-background">
                         <div className="container mx-auto">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </SidebarProvider>
    );
}
