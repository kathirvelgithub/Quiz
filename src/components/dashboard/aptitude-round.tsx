"use client";

import { useState, useEffect } from "react";
import { aptitudeQuestions } from "@/lib/mock-data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, ChevronLeft, ChevronRight, Send, BrainCircuit } from "lucide-react";
import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { doc, serverTimestamp } from "firebase/firestore";
import { useDoc } from "@/firebase/firestore/use-doc";
import { useToast } from "@/hooks/use-toast";

export default function AptitudeRound() {
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check existing submission
  const submissionRef = useMemoFirebase(
    () => user ? doc(firestore, "participants", user.uid, "answers", "round1") : null,
    [firestore, user]
  );
  const { data: existingSubmission } = useDoc(submissionRef);

  useEffect(() => {
    if (existingSubmission) {
      setIsSubmitted(true);
    }
  }, [existingSubmission]);

  const currentQuestion = aptitudeQuestions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / aptitudeQuestions.length) * 100;

  const handleAnswerChange = (value: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
  };

  const handleSubmit = () => {
    if (!user) return;

    const submissionData = {
      participantId: user.uid,
      roundId: 1,
      answers,
      totalQuestions: aptitudeQuestions.length,
      answeredCount,
      submittedAt: serverTimestamp(),
    };

    const ref = doc(firestore, "participants", user.uid, "answers", "round1");
    setDocumentNonBlocking(ref, submissionData, { merge: false });

    setIsSubmitted(true);
    toast({
      title: "✅ Round 1 Submitted!",
      description: `You answered ${answeredCount} out of ${aptitudeQuestions.length} questions.`,
    });
  };

  if (isSubmitted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-8 pb-8 space-y-4">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold">Round 1 Submitted!</h2>
            <p className="text-muted-foreground">
              Your aptitude answers have been saved. Proceed to the next round
              from the dashboard.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BrainCircuit className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">Round 1: Aptitude</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            {answeredCount}/{aptitudeQuestions.length} answered
          </span>
          <Button
            onClick={handleSubmit}
            disabled={answeredCount === 0}
            className="gap-2"
          >
            <Send className="h-4 w-4" />
            Submit Round
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Navigator Grid */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium">
            Question Navigator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {aptitudeQuestions.map((q, idx) => {
              const isAnswered = answers[q.id] !== undefined;
              const isCurrent = idx === currentQuestionIndex;
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-9 h-9 rounded-md text-xs font-medium transition-all border ${
                    isCurrent
                      ? "bg-primary text-primary-foreground border-primary ring-2 ring-primary/30"
                      : isAnswered
                      ? "bg-green-500/15 text-green-700 border-green-500/40 dark:text-green-400"
                      : "bg-muted/50 text-muted-foreground border-muted-foreground/20 hover:bg-muted"
                  }`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-primary" /> Current
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-green-500/30 border border-green-500/40" />{" "}
              Answered
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-muted/50 border border-muted-foreground/20" />{" "}
              Unanswered
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Question Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">
              Question {currentQuestionIndex + 1}
            </CardTitle>
            {answers[currentQuestion.id] && (
              <CheckCircle className="h-5 w-5 text-green-500" />
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="font-medium text-base leading-relaxed whitespace-pre-wrap">
              {currentQuestion.question}
            </p>
            <RadioGroup
              value={answers[currentQuestion.id] || ""}
              onValueChange={handleAnswerChange}
              className="space-y-2"
            >
              {currentQuestion.options.map((option, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-colors has-[:checked]:bg-primary/5 has-[:checked]:border-primary hover:bg-muted/50"
                >
                  <RadioGroupItem
                    value={option}
                    id={`q${currentQuestion.id}-o${index}`}
                  />
                  <Label
                    htmlFor={`q${currentQuestion.id}-o${index}`}
                    className="w-full cursor-pointer text-sm"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentQuestionIndex((i) => Math.max(0, i - 1))}
            disabled={currentQuestionIndex === 0}
            className="gap-1"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            {currentQuestionIndex + 1} / {aptitudeQuestions.length}
          </span>
          <Button
            variant={
              currentQuestionIndex === aptitudeQuestions.length - 1
                ? "default"
                : "outline"
            }
            onClick={() => {
              if (currentQuestionIndex === aptitudeQuestions.length - 1) {
                handleSubmit();
              } else {
                setCurrentQuestionIndex((i) =>
                  Math.min(aptitudeQuestions.length - 1, i + 1)
                );
              }
            }}
            className="gap-1"
          >
            {currentQuestionIndex === aptitudeQuestions.length - 1 ? (
              <>
                <Send className="h-4 w-4" /> Submit
              </>
            ) : (
              <>
                Next <ChevronRight className="h-4 w-4" />
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
