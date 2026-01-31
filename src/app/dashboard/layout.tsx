"use client";

import React from 'react';
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bug, CheckCircle, ChevronDown, GanttChartSquare, Home, LogOut, Trophy, Maximize, Minimize } from "lucide-react";
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Progress } from '@/components/ui/progress';
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const auth = useAuth();
    const firestore = useFirestore();
    const { user, isUserLoading } = useUser();

    const participantRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'participants', user.uid);
    }, [firestore, user]);
    const { data: participant, isLoading: isParticipantLoading } = useDoc<{name: string}>(participantRef);

    // Mock progress
    const [progress, setProgress] = React.useState(0);
    const [isFullscreen, setIsFullscreen] = React.useState(false);

    React.useEffect(() => {
        if (!isUserLoading && !user) {
            router.replace('/login');
        }
    }, [isUserLoading, user, router]);
    
    React.useEffect(() => {
        if(pathname.includes('round/1')) setProgress(0);
        if(pathname.includes('round/2')) setProgress(33);
        if(pathname.includes('round/3')) setProgress(66);
        if(pathname.includes('results')) setProgress(100);

    }, [pathname])

    React.useEffect(() => {
        const handleContextmenu = (e: MouseEvent) => {
            e.preventDefault();
        };
        document.addEventListener('contextmenu', handleContextmenu);

        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);

        return () => {
            document.removeEventListener('contextmenu', handleContextmenu);
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, []);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    };

    const handleLogout = async () => {
        await signOut(auth);
        router.push('/login');
    };

    if (isUserLoading || (user && isParticipantLoading)) {
        return (
             <div className="flex h-screen w-full items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Bug className="h-12 w-12 animate-spin text-primary" />
                    <p className="text-muted-foreground">Loading Dashboard...</p>
                </div>
            </div>
        )
    }

    return (
        <SidebarProvider>
            <div className="flex min-h-screen">
                <Sidebar collapsible="icon">
                    <SidebarHeader>
                        <Link href="/dashboard" className="flex items-center gap-2">
                           <Bug className="size-6 text-primary" />
                           <span className="font-headline font-semibold text-lg">Debug Master</span>
                        </Link>
                    </SidebarHeader>
                    <SidebarContent>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild isActive={pathname === '/dashboard'}>
                                    <Link href="/dashboard"><Home />Dashboard</Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                             <SidebarMenuItem>
                                <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/round')}>
                                    <Link href="/dashboard/round/1"><GanttChartSquare />Rounds</Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild isActive={pathname === '/dashboard/results'}>
                                    <Link href="/dashboard/results"><Trophy />Results</Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarContent>
                    <SidebarFooter>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="w-full justify-start gap-2 px-2">
                                     <Avatar className="h-8 w-8">
                                        <AvatarFallback>{participant?.name?.charAt(0) || user?.email?.charAt(0)?.toUpperCase()}</AvatarFallback>
                                    </Avatar>
                                    <div className="text-left">
                                        <p className="text-sm font-medium truncate">{participant?.name || 'User'}</p>
                                        <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                                    </div>
                                    <ChevronDown className="ml-auto size-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56 mb-2">
                                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                <DropdownMenuSeparator />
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
                        <div className="container mx-auto px-4 sm:px-8 flex h-16 items-center justify-between">
                            <div className="flex items-center gap-4">
                               <SidebarTrigger className="md:hidden" />
                               <h1 className="font-headline text-xl font-semibold">
                                    {pathname === '/dashboard' && 'Dashboard'}
                                    {pathname.startsWith('/dashboard/round') && 'Hackathon Rounds'}
                                    {pathname === '/dashboard/results' && 'My Results'}
                                </h1>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-4 w-full max-w-sm">
                                    <Progress value={progress} className="w-full" />
                                    <span className="text-sm font-medium text-muted-foreground">{progress}%</span>
                                </div>
                                 <Button variant="ghost" size="icon" onClick={toggleFullscreen}>
                                    {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                                    <span className="sr-only">Toggle Fullscreen</span>
                                </Button>
                            </div>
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
