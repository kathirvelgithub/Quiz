import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileUp, Trophy, Users } from "lucide-react";
import Link from "next/link";

const stats = [
    { title: "Total Participants", value: "150", icon: <Users className="h-4 w-4 text-muted-foreground" /> },
    { title: "Total Submissions", value: "142", icon: <Trophy className="h-4 w-4 text-muted-foreground" /> },
    { title: "Average Score", value: "78.5", icon: <Users className="h-4 w-4 text-muted-foreground" /> },
    { title: "Rounds Completed", value: "3/3", icon: <Users className="h-4 w-4 text-muted-foreground" /> },
]

export default function AdminDashboardPage() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="font-headline text-3xl font-bold">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Overview of the hackathon event.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <FileUp className="mr-2 h-4 w-4" />
                        Declare Winners
                    </Button>
                    <Button>
                        <Download className="mr-2 h-4 w-4" />
                        Export Excel
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map(stat => (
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
                <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Button asChild variant="outline" size="lg"><Link href="/admin/participants">Manage Participants</Link></Button>
                    <Button asChild variant="outline" size="lg"><Link href="/admin/questions">Upload Questions</Link></Button>
                    <Button asChild variant="outline" size="lg"><Link href="/admin/submissions">View Submissions</Link></Button>
                    <Button asChild variant="destructive" size="lg">End Hackathon</Button>
                </CardContent>
            </Card>
        </div>
    )
}
