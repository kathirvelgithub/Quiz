import CountdownTimer from "@/components/dashboard/countdown-timer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Lock, PlayCircle } from "lucide-react";
import Link from "next/link";

const rounds = [
    {
        id: 1,
        title: "Round 1: Aptitude",
        description: "25 MCQs to test your logical reasoning.",
        status: "completed", // "locked", "active", "completed"
    },
    {
        id: 2,
        title: "Round 2: Debugging",
        description: "Fix buggy code in Python and Java.",
        status: "active",
    },
    {
        id: 3,
        title: "Round 3: Logic Debugging",
        description: "Solve complex logical challenges.",
        status: "locked",
    },
];

const getStatusIcon = (status: string) => {
    switch (status) {
        case "completed":
            return <CheckCircle className="size-5 text-green-500" />;
        case "active":
            return <PlayCircle className="size-5 text-blue-500" />;
        case "locked":
            return <Lock className="size-5 text-muted-foreground" />;
        default:
            return null;
    }
};

const getButtonContent = (status: string) => {
    switch(status) {
        case "completed":
            return { text: "View Round", variant: "outline" as const, disabled: false };
        case "active":
            return { text: "Start Round", variant: "default" as const, disabled: false };
        case "locked":
            return { text: "Locked", variant: "secondary" as const, disabled: true };
        default:
            return { text: "Locked", variant: "secondary" as const, disabled: true };
    }
}

export default function DashboardPage() {
    const allRoundsCompleted = rounds.every(r => r.status === 'completed');

    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-3xl font-bold">Welcome, John Doe!</h1>
                <p className="text-muted-foreground">The clock is ticking. Good luck!</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Time Remaining</CardTitle>
                </CardHeader>
                <CardContent>
                    <CountdownTimer duration={3 * 60 * 60} />
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rounds.map((round) => {
                     const { text, variant, disabled } = getButtonContent(round.status);
                    return (
                        <Card key={round.id} className="flex flex-col">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle className="font-headline">{round.title}</CardTitle>
                                    {getStatusIcon(round.status)}
                                </div>
                                <CardDescription>{round.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-sm capitalize text-muted-foreground">Status: <span className="font-semibold">{round.status}</span></p>
                            </CardContent>
                            <CardFooter>
                                <Button asChild className="w-full" variant={variant} disabled={disabled}>
                                    <Link href={`/dashboard/round/${round.id}`}>{text}</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    )
                })}
            </div>
            
            {allRoundsCompleted && (
                 <Card className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
                    <CardHeader>
                        <CardTitle className="font-headline text-green-800 dark:text-green-200">All Rounds Completed!</CardTitle>
                        <CardDescription className="text-green-700 dark:text-green-300">
                            Congratulations on completing all rounds. You can now submit your final answers or review your rounds.
                        </CardDescription>
                    </CardHeader>
                    <CardFooter>
                        <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                            <CheckCircle className="mr-2 size-4" /> Final Submit
                        </Button>
                    </CardFooter>
                </Card>
            )}
        </div>
    )
}
