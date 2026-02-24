"use client";

import { useMemo } from "react";
import CountdownTimer from "@/components/dashboard/countdown-timer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Lock, PlayCircle, BrainCircuit, Bug, Code2, Trophy } from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { useDoc } from "@/firebase/firestore/use-doc";
import { doc } from "firebase/firestore";

const roundsMeta = [
    {
        id: 1,
        title: "Round 1: Aptitude",
        description: "25 MCQs to test your logical reasoning and problem-solving skills.",
        icon: <BrainCircuit className="size-5" />,
        submissionKey: "round1",
        submissionCollection: "answers",
    },
    {
        id: 2,
        title: "Round 2: Debugging",
        description: "Find and fix bugs in Python and Java code snippets.",
        icon: <Bug className="size-5" />,
        submissionKey: "round2",
        submissionCollection: "submissions",
    },
    {
        id: 3,
        title: "Round 3: Problem Solving",
        description: "Solve LeetCode-style algorithmic problems in Python or Java.",
        icon: <Code2 className="size-5" />,
        submissionKey: "round3",
        submissionCollection: "submissions",
    },
];

const getStatusIcon = (status: string) => {
    switch (status) {
        case "completed":
            return <CheckCircle className="size-5 text-green-500" />;
        case "active":
            return <PlayCircle className="size-5 text-blue-500 animate-pulse" />;
        case "locked":
            return <Lock className="size-5 text-muted-foreground" />;
        default:
            return null;
    }
};

const getButtonContent = (status: string) => {
    switch (status) {
        case "completed":
            return { text: "Review", variant: "outline" as const, disabled: false };
        case "active":
            return { text: "Start Round", variant: "default" as const, disabled: false };
        case "locked":
            return { text: "Locked", variant: "secondary" as const, disabled: true };
        default:
            return { text: "Locked", variant: "secondary" as const, disabled: true };
    }
};

const getStatusBadge = (status: string) => {
    switch (status) {
        case "completed":
            return <Badge className="bg-green-500/10 text-green-600 border-green-500/30">Completed</Badge>;
        case "active":
            return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/30">Active</Badge>;
        case "locked":
            return <Badge variant="secondary">Locked</Badge>;
        default:
            return null;
    }
};

export default function DashboardPage() {
    const { user } = useUser();
    const firestore = useFirestore();

    // Read participant profile for real name
    const participantRef = useMemoFirebase(() => user ? doc(firestore, "participants", user.uid) : null, [firestore, user]);
    const { data: participant } = useDoc(participantRef);

    // Check submission status for each round
    const r1Ref = useMemoFirebase(() => user ? doc(firestore, "participants", user.uid, "answers", "round1") : null, [firestore, user]);
    const r2Ref = useMemoFirebase(() => user ? doc(firestore, "participants", user.uid, "submissions", "round2") : null, [firestore, user]);
    const r3Ref = useMemoFirebase(() => user ? doc(firestore, "participants", user.uid, "submissions", "round3") : null, [firestore, user]);

    const { data: r1Data } = useDoc(r1Ref);
    const { data: r2Data } = useDoc(r2Ref);
    const { data: r3Data } = useDoc(r3Ref);

    const participantName = (participant as Record<string, unknown>)?.name as string || user?.displayName || "Participant";

    // Determine round statuses dynamically
    const roundStatuses = useMemo(() => {
        const submissions = [!!r1Data, !!r2Data, !!r3Data];
        return roundsMeta.map((round, idx) => {
            if (submissions[idx]) return "completed";
            // First uncompleted round is active, rest are locked
            const prevCompleted = idx === 0 || submissions.slice(0, idx).every(Boolean);
            return prevCompleted ? "active" : "locked";
        });
    }, [r1Data, r2Data, r3Data]);

    const allRoundsCompleted = roundStatuses.every((s) => s === "completed");
    const completedCount = roundStatuses.filter((s) => s === "completed").length;

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="font-headline text-3xl font-bold">
                        Welcome, {participantName}!
                    </h1>
                    <p className="text-muted-foreground">
                        {allRoundsCompleted
                            ? "All rounds completed! Great job! 🎉"
                            : "The clock is ticking. Good luck!"}
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Trophy className="size-5 text-yellow-500" />
                    <span className="text-sm font-medium">
                        {completedCount}/{roundsMeta.length} rounds completed
                    </span>
                </div>
            </div>

            {/* Timer */}
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="font-headline text-lg">Time Remaining</CardTitle>
                </CardHeader>
                <CardContent>
                    <CountdownTimer duration={3 * 60 * 60} />
                </CardContent>
            </Card>

            {/* Progress Bar */}
            <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Overall Progress</span>
                    <span className="font-medium">{Math.round((completedCount / roundsMeta.length) * 100)}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                        className="h-full rounded-full bg-primary transition-all duration-500"
                        style={{ width: `${(completedCount / roundsMeta.length) * 100}%` }}
                    />
                </div>
            </div>

            {/* Round Cards */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {roundsMeta.map((round, idx) => {
                    const status = roundStatuses[idx];
                    const { text, variant, disabled } = getButtonContent(status);
                    return (
                        <Card
                            key={round.id}
                            className={`flex flex-col transition-all ${
                                status === "active" ? "ring-2 ring-primary/50 shadow-lg" : ""
                            } ${status === "locked" ? "opacity-60" : ""}`}
                        >
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        {round.icon}
                                        <CardTitle className="font-headline text-base">
                                            {round.title}
                                        </CardTitle>
                                    </div>
                                    {getStatusIcon(status)}
                                </div>
                                <CardDescription className="mt-1">
                                    {round.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                {getStatusBadge(status)}
                            </CardContent>
                            <CardFooter>
                                {disabled ? (
                                    <Button className="w-full" variant={variant} disabled>
                                        <Lock className="mr-2 size-4" /> {text}
                                    </Button>
                                ) : (
                                    <Button asChild className="w-full" variant={variant}>
                                        <Link href={`/dashboard/round/${round.id}`}>{text}</Link>
                                    </Button>
                                )}
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>

            {/* All Rounds Completed */}
            {allRoundsCompleted && (
                <Card className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
                    <CardHeader>
                        <CardTitle className="font-headline text-green-800 dark:text-green-200">
                            🎉 All Rounds Completed!
                        </CardTitle>
                        <CardDescription className="text-green-700 dark:text-green-300">
                            Congratulations on completing all rounds. Your submissions have been saved.
                            Check the results page once grading is complete.
                        </CardDescription>
                    </CardHeader>
                    <CardFooter>
                        <Button asChild className="w-full bg-green-600 hover:bg-green-700 text-white">
                            <Link href="/dashboard/results">
                                <Trophy className="mr-2 size-4" /> View Results
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            )}
        </div>
    );
}
