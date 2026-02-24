"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trophy, Clock, BarChart3 } from "lucide-react";
import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { useDoc } from "@/firebase/firestore/use-doc";
import { doc } from "firebase/firestore";
import { Badge } from "@/components/ui/badge";

export default function ResultsPage() {
    const { user } = useUser();
    const firestore = useFirestore();

    const resultsRef = useMemoFirebase(
        () => user ? doc(firestore, "participants", user.uid, "results", "evaluation") : null,
        [firestore, user]
    );
    const { data: results, isLoading: loading } = useDoc(resultsRef);

    const eval_ = results as Record<string, unknown> | null;

    if (loading) {
        return (
            <div className="space-y-8">
                <div>
                    <h1 className="font-headline text-3xl font-bold">Your Results</h1>
                    <p className="text-muted-foreground">Loading your results...</p>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                        <Card key={i}>
                            <CardContent className="pt-6">
                                <div className="h-20 animate-pulse bg-muted rounded" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }

    if (!eval_) {
        return (
            <div className="space-y-8">
                <div>
                    <h1 className="font-headline text-3xl font-bold">Your Results</h1>
                    <p className="text-muted-foreground">Thank you for participating!</p>
                </div>
                <Card>
                    <CardContent className="pt-8 pb-8 text-center space-y-4">
                        <Clock className="h-16 w-16 text-muted-foreground mx-auto" />
                        <h2 className="text-2xl font-bold">Results Pending</h2>
                        <p className="text-muted-foreground max-w-md mx-auto">
                            Your submissions are being evaluated. Results will appear here once the
                            grading is complete. Thank you for your patience!
                        </p>
                        <Badge variant="secondary" className="text-sm">
                            <Clock className="h-3 w-3 mr-1" /> Under Review
                        </Badge>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const r1Score = (eval_.round1Score as number) ?? 0;
    const r1Max = (eval_.round1Max as number) ?? 40;
    const r2Score = (eval_.round2Score as number) ?? 0;
    const r2Max = (eval_.round2Max as number) ?? 30;
    const r3Score = (eval_.round3Score as number) ?? 0;
    const r3Max = (eval_.round3Max as number) ?? 30;
    const totalScore = (eval_.totalScore as number) ?? 0;
    const totalMax = (eval_.totalMax as number) ?? 100;

    const rounds = [
        { round: "Round 1 — Aptitude", marks: r1Score, total: r1Max },
        { round: "Round 2 — Debugging", marks: r2Score, total: r2Max },
        { round: "Round 3 — LeetCode", marks: r3Score, total: r3Max },
    ];

    const pct = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 0;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-3xl font-bold">Your Results</h1>
                <p className="text-muted-foreground">Here&apos;s how you performed in the hackathon. Congratulations!</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="bg-primary text-primary-foreground">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Score</CardTitle>
                        <Trophy className="h-4 w-4 text-primary-foreground/70" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">{totalScore} / {totalMax}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Percentage</CardTitle>
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">{pct}%</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Grade</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">
                            {pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : pct >= 50 ? "D" : "F"}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Round-wise Breakdown</CardTitle>
                    <CardDescription>Your marks in each round.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Round</TableHead>
                                <TableHead className="text-right">Marks Obtained</TableHead>
                                <TableHead className="text-right">Total Marks</TableHead>
                                <TableHead className="text-right">Percentage</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rounds.map((round) => (
                                <TableRow key={round.round}>
                                    <TableCell className="font-medium">{round.round}</TableCell>
                                    <TableCell className="text-right font-semibold">{round.marks}</TableCell>
                                    <TableCell className="text-right">{round.total}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant={round.total > 0 && round.marks / round.total >= 0.7 ? "default" : "secondary"}>
                                            {round.total > 0 ? Math.round((round.marks / round.total) * 100) : 0}%
                                        </Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                            <TableRow className="font-bold border-t-2">
                                <TableCell>Total</TableCell>
                                <TableCell className="text-right">{totalScore}</TableCell>
                                <TableCell className="text-right">{totalMax}</TableCell>
                                <TableCell className="text-right">
                                    <Badge variant={pct >= 70 ? "default" : "secondary"}>{pct}%</Badge>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
