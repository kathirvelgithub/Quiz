import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { participants } from "@/lib/mock-data";
import { ArrowRight } from "lucide-react";


export default function SubmissionsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Submissions</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Rank</TableHead>
                            <TableHead>Participant</TableHead>
                            <TableHead>Score</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {participants.sort((a,b) => a.rank - b.rank).map((participant) => (
                            <TableRow key={participant.id}>
                                <TableCell>
                                    <Badge variant="outline" className="text-lg font-bold p-2">
                                        #{participant.rank}
                                    </Badge>
                                </TableCell>
                                <TableCell className="font-medium">{participant.name}</TableCell>
                                <TableCell>{participant.marks}/100</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">
                                        View Answers
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
