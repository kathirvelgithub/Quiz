"use client";

import React from 'react';
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bug, CheckCircle, ChevronDown, GanttChartSquare, Home, LogOut, Trophy, Maximize, Minimize } from "lucide-react";
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useAuth, useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, serverTimestamp } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import CountdownTimer from '@/components/dashboard/countdown-timer';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { useToast } from '@/hooks/use-toast';
import { aptitudeQuestions, debuggingProblems, leetcodeProblems } from '@/lib/mock-data';

const HACKATHON_DURATION = 3 * 60 * 60; // 3 hours in seconds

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
    const { toast } = useToast();

    const participantRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'participants', user.uid);
    }, [firestore, user]);
    const { data: participant, isLoading: isParticipantLoading } = useDoc<{name: string}>(participantRef);

    // Check existing submissions to know what to auto-submit
    const r1Ref = useMemoFirebase(() => user ? doc(firestore, "participants", user.uid, "answers", "round1") : null, [firestore, user]);
    const r2Ref = useMemoFirebase(() => user ? doc(firestore, "participants", user.uid, "submissions", "round2") : null, [firestore, user]);
    const r3Ref = useMemoFirebase(() => user ? doc(firestore, "participants", user.uid, "submissions", "round3") : null, [firestore, user]);
    const { data: r1Data } = useDoc(r1Ref);
    const { data: r2Data } = useDoc(r2Ref);
    const { data: r3Data } = useDoc(r3Ref);

    const [isFullscreen, setIsFullscreen] = React.useState(false);

    React.useEffect(() => {
        if (!isUserLoading && !user) {
            router.replace('/login');
        }
    }, [isUserLoading, user, router]);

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

    // Auto-submit all unsubmitted rounds when time is up
    const handleTimeUp = React.useCallback(() => {
        if (!user) return;

        let autoSubmitted = 0;

        // Auto-submit Round 1 if not already submitted
        if (!r1Data) {
            const ref = doc(firestore, "participants", user.uid, "answers", "round1");
            setDocumentNonBlocking(ref, {
                participantId: user.uid,
                roundId: 1,
                answers: {},
                totalQuestions: aptitudeQuestions.length,
                answeredCount: 0,
                submittedAt: serverTimestamp(),
                autoSubmitted: true,
            }, { merge: false });
            autoSubmitted++;
        }

        // Auto-submit Round 2 if not already submitted
        if (!r2Data) {
            const ref = doc(firestore, "participants", user.uid, "submissions", "round2");
            const solutions: Record<string, { title: string; code: string; language: string }> = {};
            debuggingProblems.forEach((p) => {
                solutions[`problem${p.id}`] = { title: p.title, code: p.code, language: p.language };
            });
            setDocumentNonBlocking(ref, {
                participantId: user.uid,
                roundId: 2,
                solutions,
                submittedAt: serverTimestamp(),
                autoSubmitted: true,
            }, { merge: false });
            autoSubmitted++;
        }

        // Auto-submit Round 3 if not already submitted
        if (!r3Data) {
            const ref = doc(firestore, "participants", user.uid, "submissions", "round3");
            setDocumentNonBlocking(ref, {
                participantId: user.uid,
                roundId: 3,
                solutions: Object.fromEntries(
                    leetcodeProblems.map((p) => [
                        `problem${p.id}`,
                        { title: p.title, code: p.starterCode.python, language: "python" },
                    ])
                ),
                submittedAt: serverTimestamp(),
                autoSubmitted: true,
            }, { merge: false });
            autoSubmitted++;
        }

        if (autoSubmitted > 0) {
            toast({
                title: "⏰ Time's Up!",
                description: `${autoSubmitted} unsubmitted round(s) have been auto-submitted.`,
                variant: "destructive",
            });
        } else {
            toast({
                title: "⏰ Time's Up!",
                description: "All rounds were already submitted. Great job!",
            });
        }
    }, [user, firestore, r1Data, r2Data, r3Data, toast]);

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
                               <SidebarTrigger />
                               <h1 className="font-headline text-xl font-semibold hidden sm:block">
                                    {pathname === '/dashboard' && 'Dashboard'}
                                    {pathname.startsWith('/dashboard/round') && 'Hackathon Rounds'}
                                    {pathname === '/dashboard/results' && 'My Results'}
                                </h1>
                            </div>
                            <div className="flex items-center gap-3">
                                <CountdownTimer duration={HACKATHON_DURATION} variant="mini" onTimeUp={handleTimeUp} />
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
