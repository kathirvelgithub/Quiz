"use client"

import { useState } from "react";
import { aptitudeQuestions } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle, Timer } from "lucide-react";

export default function AptitudeRound() {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [isCompleted, setIsCompleted] = useState(false);

    const currentQuestion = aptitudeQuestions[currentQuestionIndex];
    const progress = (currentQuestionIndex / aptitudeQuestions.length) * 100;

    const handleAnswerChange = (value: string) => {
        setAnswers({ ...answers, [currentQuestion.id]: value });
    };

    const handleNext = () => {
        if (currentQuestionIndex < aptitudeQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setIsCompleted(true);
        }
    };

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    };

    if (isCompleted) {
        return (
            <Alert variant="default" className="border-green-500">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle className="font-headline text-green-700">Round 1 Completed!</AlertTitle>
                <AlertDescription>
                    Your answers for the aptitude round have been saved. You can now proceed to the next round from the dashboard.
                </AlertDescription>
            </Alert>
        )
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle className="font-headline text-2xl">Round 1: Aptitude</CardTitle>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground p-2 rounded-md bg-secondary">
                        <Timer className="size-4" />
                        <span>25:00</span>
                    </div>
                </div>
                <CardDescription>Question {currentQuestionIndex + 1} of {aptitudeQuestions.length}</CardDescription>
                <Progress value={progress} className="mt-2" />
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <p className="font-semibold text-lg">{currentQuestion.question}</p>
                    <RadioGroup
                        value={answers[currentQuestion.id] || ""}
                        onValueChange={handleAnswerChange}
                        className="space-y-2"
                    >
                        {currentQuestion.options.map((option, index) => (
                            <div key={index} className="flex items-center space-x-2 p-3 rounded-md border has-[:checked]:bg-accent/50 has-[:checked]:border-primary transition-colors">
                                <RadioGroupItem value={option} id={`q${currentQuestion.id}-o${index}`} />
                                <Label htmlFor={`q${currentQuestion.id}-o${index}`} className="w-full cursor-pointer">{option}</Label>
                            </div>
                        ))}
                    </RadioGroup>
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={handlePrevious} disabled={currentQuestionIndex === 0}>
                    Previous
                </Button>
                <Button onClick={handleNext}>
                    {currentQuestionIndex === aptitudeQuestions.length - 1 ? "Finish Round" : "Next"}
                </Button>
            </CardFooter>
        </Card>
    );
}
