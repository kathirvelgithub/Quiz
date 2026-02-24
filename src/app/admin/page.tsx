"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileUp, Trophy, Users, BarChart3, FileCheck } from "lucide-react";
import Link from "next/link";
import { useFirestore } from "@/firebase";
import { useMemoFirebase } from "@/firebase/provider";
import { useCollection } from "@/firebase/firestore/use-collection";
import { collection } from "firebase/firestore";

export default function AdminDashboardPage() {
    const firestore = useFirestore();

    const participantsRef = useMemoFirebase(
        () => collection(firestore, "participants"),
        [firestore]
    );
    const { data: participantsList, isLoading: loading } = useCollection(participantsRef);

    const participantCount = participantsList?.length || 0;

    const stats = [
        {
            title: "Total Participants",
            value: loading ? "..." : String(participantCount),
            icon: <Users className="h-4 w-4 text-muted-foreground" />,
        },
        {
            title: "Rounds",
            value: "3",
            icon: <BarChart3 className="h-4 w-4 text-muted-foreground" />,
        },
        {
            title: "Round Types",
            value: "MCQ / Debug / Code",
            icon: <FileCheck className="h-4 w-4 text-muted-foreground" />,
        },
        {
            title: "Duration",
            value: "3 Hours",
            icon: <Trophy className="h-4 w-4 text-muted-foreground" />,
        },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                    <h1 className="font-headline text-3xl font-bold">
                        Admin Dashboard
                    </h1>
                    <p className="text-muted-foreground">
                        Overview of the hackathon event.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <FileUp className="mr-2 h-4 w-4" />
                        Declare Winners
                    </Button>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Export Data
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            {stat.icon}
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button asChild variant="outline" size="lg">
                        <Link href="/admin/participants">
                            <Users className="mr-2 h-4 w-4" /> Manage Participants
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                        <Link href="/admin/questions">
                            <FileCheck className="mr-2 h-4 w-4" /> View Questions
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                        <Link href="/admin/submissions">
                            <BarChart3 className="mr-2 h-4 w-4" /> View Submissions
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
