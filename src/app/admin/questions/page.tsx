import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { aptitudeQuestions, debuggingProblems, leetcodeProblems } from "@/lib/mock-data";
import { BrainCircuit, Bug, Code2 } from "lucide-react";

export default function QuestionsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-headline text-3xl font-bold">Manage Questions</h1>
                <p className="text-muted-foreground">View all questions across the three rounds.</p>
            </div>

            {/* Round 1: Aptitude */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <BrainCircuit className="h-5 w-5 text-primary" />
                        <CardTitle className="font-headline">Round 1: Aptitude ({aptitudeQuestions.length} Questions)</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[60px]">#</TableHead>
                                <TableHead>Question</TableHead>
                                <TableHead className="text-right">Options</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {aptitudeQuestions.slice(0, 10).map((q) => (
                                <TableRow key={q.id}>
                                    <TableCell className="font-medium">{q.id}</TableCell>
                                    <TableCell className="truncate max-w-sm">{q.question.split("\n")[0]}</TableCell>
                                    <TableCell className="text-right">{q.options.length}</TableCell>
                                </TableRow>
                            ))}
                            {aptitudeQuestions.length > 10 && (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center text-muted-foreground text-sm">
                                        ... and {aptitudeQuestions.length - 10} more questions
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Round 2: Debugging */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Bug className="h-5 w-5 text-primary" />
                        <CardTitle className="font-headline">Round 2: Debugging</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="space-y-3">
                    {debuggingProblems.map((problem) => (
                        <div key={problem.id} className="p-3 bg-muted/50 rounded-lg border">
                            <div className="flex items-center gap-2 mb-1">
                                <Badge variant={problem.language === 'python' ? 'default' : 'secondary'}>
                                    {problem.language === 'python' ? 'Python' : 'Java'}
                                </Badge>
                                <span className="font-medium text-sm">{problem.title}</span>
                            </div>
                            <p className="text-sm text-muted-foreground">{problem.description}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* Round 3: Problem Solving */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Code2 className="h-5 w-5 text-primary" />
                        <CardTitle className="font-headline">Round 3: Problem Solving ({leetcodeProblems.length} Problems)</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[60px]">#</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Difficulty</TableHead>
                                <TableHead className="text-right">Examples</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {leetcodeProblems.map((p) => (
                                <TableRow key={p.id}>
                                    <TableCell className="font-medium">{p.id}</TableCell>
                                    <TableCell className="font-medium">{p.title}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant="outline"
                                            className={
                                                p.difficulty === "Easy"
                                                    ? "text-green-600 border-green-500/30"
                                                    : p.difficulty === "Medium"
                                                    ? "text-yellow-600 border-yellow-500/30"
                                                    : "text-red-600 border-red-500/30"
                                            }
                                        >
                                            {p.difficulty}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{p.examples.length}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
