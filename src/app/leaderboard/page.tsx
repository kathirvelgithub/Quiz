import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { participants } from "@/lib/mock-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Trophy } from "lucide-react";

export default function LeaderboardPage() {
    const avatars = PlaceHolderImages.filter(p => p.id.startsWith('avatar'));
    const sortedParticipants = [...participants].sort((a, b) => a.rank - b.rank);

    return (
        <div className="container mx-auto py-8 px-4">
            <div className="mb-8 text-center">
                <h1 className="font-headline text-4xl font-bold">Leaderboard</h1>
                <p className="text-muted-foreground">See how you stack up against the competition.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline">
                        <Trophy className="text-yellow-500" />
                        Top Participants
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[80px]">Rank</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>College</TableHead>
                                <TableHead className="text-right">Marks</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedParticipants.map((participant, index) => (
                                <TableRow key={participant.id}>
                                    <TableCell>
                                        <Badge variant={participant.rank <= 3 ? "default" : "outline"} className="text-lg font-bold p-2">
                                            #{participant.rank}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-9 w-9">
                                                {avatars[index % avatars.length] && <AvatarImage src={avatars[index % avatars.length].imageUrl} alt="Avatar" />}
                                                <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <p className="font-medium">{participant.name}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>{participant.college}</TableCell>
                                    <TableCell className="text-right font-medium">{participant.marks}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
