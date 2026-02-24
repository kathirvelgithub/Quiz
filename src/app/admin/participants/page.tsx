"use client";

import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Users } from "lucide-react";
import { useFirestore } from "@/firebase";
import { useMemoFirebase } from "@/firebase/provider";
import { useCollection } from "@/firebase/firestore/use-collection";
import { collection } from "firebase/firestore";

export default function ParticipantsPage() {
    const firestore = useFirestore();
    const [searchQuery, setSearchQuery] = useState("");

    const participantsRef = useMemoFirebase(
        () => collection(firestore, "participants"),
        [firestore]
    );
    const { data: participantsList, isLoading: loading } = useCollection(participantsRef);

    const participants = (participantsList || []) as Array<Record<string, unknown>>;

    const filtered = participants.filter((p) => {
        const name = (p.name as string || "").toLowerCase();
        const email = (p.email as string || "").toLowerCase();
        const college = (p.college as string || "").toLowerCase();
        const q = searchQuery.toLowerCase();
        return name.includes(q) || email.includes(q) || college.includes(q);
    });

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center flex-wrap gap-4">
                    <div className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        <CardTitle className="font-headline">
                            Participants ({filtered.length})
                        </CardTitle>
                    </div>
                    <div className="relative ml-auto flex-1 md:grow-0">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search by name, email, or college..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
                        />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {loading ? (
                    <div className="space-y-3">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="h-12 animate-pulse bg-muted rounded" />
                        ))}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                        {searchQuery
                            ? "No participants match your search."
                            : "No participants registered yet."}
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>College</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Phone</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filtered.map((participant) => {
                                const name = participant.name as string || "Unknown";
                                const email = participant.email as string || "";
                                const college = participant.college as string || "";
                                const department = participant.department as string || "";
                                const phone = participant.phone as string || "";
                                return (
                                    <TableRow key={participant.id as string || email}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-9 w-9">
                                                    <AvatarFallback>
                                                        {name.charAt(0).toUpperCase()}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="grid gap-0.5">
                                                    <p className="font-medium">{name}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {email}
                                                    </p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{college}</TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    department === "Engineering"
                                                        ? "default"
                                                        : "secondary"
                                                }
                                            >
                                                {department}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="font-mono text-sm">
                                            {phone}
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
}
