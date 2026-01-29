import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trophy } from "lucide-react";
import { userResults } from "@/lib/mock-data";

export default function ResultsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-3xl font-bold">Your Results</h1>
                <p className="text-muted-foreground">Here's how you performed in the hackathon. Congratulations!</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-primary text-primary-foreground">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Your Rank</CardTitle>
                        <Trophy className="h-4 w-4 text-primary-foreground/70" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">#{userResults.rank}</div>
                        <p className="text-xs text-primary-foreground/70">
                            out of 150 participants
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Marks</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{userResults.totalMarks} / 100</div>
                        <p className="text-xs text-muted-foreground">
                            Excellent performance!
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Round-wise Score</CardTitle>
                    <CardDescription>A detailed breakdown of your marks in each round.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Round</TableHead>
                                <TableHead className="text-right">Marks Obtained</TableHead>
                                <TableHead className="text-right">Total Marks</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {userResults.roundWise.map((round) => (
                                <TableRow key={round.round}>
                                    <TableCell className="font-medium">{round.round}</TableCell>
                                    <TableCell className="text-right font-semibold">{round.marks}</TableCell>
                                    <TableCell className="text-right">{round.total}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
