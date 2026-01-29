import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { participants } from "@/lib/mock-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Search } from "lucide-react";

export default function ParticipantsPage() {
    const avatars = PlaceHolderImages.filter(p => p.id.startsWith('avatar'));
    
    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-headline">Participants</CardTitle>
                    <div className="relative ml-auto flex-1 md:grow-0">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search..."
                            className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                        />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>College</TableHead>
                            <TableHead>Department</TableHead>
                            <TableHead className="text-right">Marks</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {participants.map((participant, index) => (
                            <TableRow key={participant.id}>
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-9 w-9">
                                            {avatars[index % avatars.length] && <AvatarImage src={avatars[index % avatars.length].imageUrl} alt="Avatar" />}
                                            <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div className="grid gap-0.5">
                                            <p className="font-medium">{participant.name}</p>
                                            <p className="text-xs text-muted-foreground">{participant.email}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>{participant.college}</TableCell>
                                <TableCell>
                                    <Badge variant={participant.department === 'Engineering' ? 'default' : 'secondary'}>
                                        {participant.department}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right font-medium">{participant.marks}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
