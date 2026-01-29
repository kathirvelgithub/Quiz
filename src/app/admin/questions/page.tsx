import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { aptitudeQuestions, debuggingProblems } from "@/lib/mock-data";
import { Upload } from "lucide-react";

export default function QuestionsPage() {
    return (
        <div className="space-y-8">
             <div>
                <h1 className="font-headline text-3xl font-bold">Manage Questions</h1>
                <p className="text-muted-foreground">Upload, view, and edit questions for each round.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Upload Questions</CardTitle>
                    <CardDescription>Upload a JSON or CSV file to add or update questions for a round.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-4 p-6 border-2 border-dashed rounded-lg">
                        <Upload className="size-8 text-muted-foreground" />
                        <div className="space-y-1">
                            <h3 className="font-semibold">Drag and drop a file or click to upload</h3>
                            <p className="text-sm text-muted-foreground">Supported formats: JSON, CSV</p>
                        </div>
                        <Button variant="outline" className="ml-auto">Choose File</Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Round 1: Aptitude Questions</CardTitle>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>#</TableHead>
                                <TableHead>Question</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                           {aptitudeQuestions.slice(0, 5).map(q => (
                               <TableRow key={q.id}>
                                   <TableCell>{q.id}</TableCell>
                                   <TableCell className="truncate max-w-sm">{q.question}</TableCell>
                               </TableRow>
                           ))}
                        </TableBody>
                     </Table>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Round 2 & 3: Debugging Problems</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <h3 className="font-semibold">Round 2</h3>
                         <p className="text-sm text-muted-foreground mt-1">Python: {debuggingProblems[2].python.title}</p>
                         <p className="text-sm text-muted-foreground">Java: {debuggingProblems[2].java.title}</p>
                    </div>
                    <div>
                        <h3 className="font-semibold">Round 3</h3>
                         <p className="text-sm text-muted-foreground mt-1">Python: {debuggingProblems[3].python.title}</p>
                         <p className="text-sm text-muted-foreground">Java: {debuggingProblems[3].java.title}</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
