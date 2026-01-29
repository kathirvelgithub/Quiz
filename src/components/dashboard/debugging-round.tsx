"use client"

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { debuggingProblems } from "@/lib/mock-data"
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

interface DebuggingRoundProps {
    roundId: 2 | 3;
}

export default function DebuggingRound({ roundId }: DebuggingRoundProps) {
    const { toast } = useToast();
    const problems = debuggingProblems[roundId];
    const [pythonCode, setPythonCode] = useState(problems.python.code);
    const [javaCode, setJavaCode] = useState(problems.java.code);

    const pythonLogo = PlaceHolderImages.find(p => p.id === 'python-logo');
    const javaLogo = PlaceHolderImages.find(p => p.id === 'java-logo');

    useEffect(() => {
        const handleCopy = (e: ClipboardEvent) => {
            e.preventDefault();
            toast({
                title: "Action Disabled",
                description: "Copy/paste is disabled for this round.",
                variant: "destructive"
            });
        };

        const handleVisibilityChange = () => {
            if (document.hidden) {
                toast({
                    title: "Warning: Tab Switch Detected",
                    description: "Switching tabs is prohibited and is being monitored.",
                    variant: "destructive"
                });
            }
        };

        document.addEventListener('copy', handleCopy);
        document.addEventListener('paste', handleCopy);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            document.removeEventListener('copy', handleCopy);
            document.removeEventListener('paste', handleCopy);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [toast]);

    const CodeEditor = ({ code, setCode, problem }: { code: string, setCode: (code: string) => void, problem: any }) => (
        <div className="grid lg:grid-cols-2 gap-4">
            <div>
                <CardTitle className="font-headline mb-2">{problem.title}</CardTitle>
                <CardDescription className="mb-4">{problem.description}</CardDescription>
                <div className='font-code bg-muted rounded-md border p-4 h-96 overflow-auto'>
                    <Textarea 
                        value={code} 
                        onChange={(e) => setCode(e.target.value)}
                        className="font-code bg-transparent border-0 focus-visible:ring-0 h-full resize-none text-base"
                    />
                </div>
            </div>
            <div>
                <CardTitle className="font-headline mb-2">Output</CardTitle>
                <div className="bg-muted rounded-md border p-4 h-96 overflow-auto font-code text-sm text-muted-foreground">
                    <p>// Click "Run Code" to see the output here.</p>
                </div>
            </div>
        </div>
    );

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Round {roundId}: {roundId === 2 ? 'Debugging' : 'Logic Debugging'}</CardTitle>
                <CardDescription>
                    Find and fix the bugs in the code snippets below. You cannot copy or paste code, or switch tabs.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="python">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="python">
                            {pythonLogo && <Image src={pythonLogo.imageUrl} alt="Python" width={20} height={20} className="mr-2" data-ai-hint={pythonLogo.imageHint}/>}
                            Python
                        </TabsTrigger>
                        <TabsTrigger value="java">
                            {javaLogo && <Image src={javaLogo.imageUrl} alt="Java" width={20} height={20} className="mr-2" data-ai-hint={javaLogo.imageHint} />}
                            Java
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="python" className="mt-4">
                        <CodeEditor code={pythonCode} setCode={setPythonCode} problem={problems.python} />
                    </TabsContent>
                    <TabsContent value="java" className="mt-4">
                        <CodeEditor code={javaCode} setCode={setJavaCode} problem={problems.java} />
                    </TabsContent>
                </Tabs>
                <div className="flex justify-end gap-2 mt-4">
                    <Button variant="secondary">Run Code</Button>
                    <Button>Submit Code</Button>
                </div>
            </CardContent>
        </Card>
    );
}
