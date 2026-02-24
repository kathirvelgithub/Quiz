"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { leetcodeProblems, debugLanguages, type LeetcodeProblem, type DebugLanguage } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Code2,
  Send,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { useUser, useFirestore, useMemoFirebase } from "@/firebase";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { doc, serverTimestamp } from "firebase/firestore";
import { useDoc } from "@/firebase/firestore/use-doc";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function LeetcodeRound() {
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();
  const [currentProblemIndex, setCurrentProblemIndex] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState<DebugLanguage>(
    "python"
  );
  const [solutions, setSolutions] = useState<
    Record<number, Record<string, string>>
  >({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check if already submitted
  const submissionRef = useMemoFirebase(
    () => user ? doc(firestore, "participants", user.uid, "submissions", "round3") : null,
    [firestore, user]
  );
  const { data: existingSubmission } = useDoc(submissionRef);

  useEffect(() => {
    if (existingSubmission) {
      setIsSubmitted(true);
    }
  }, [existingSubmission]);

  const problem = leetcodeProblems[currentProblemIndex];

  const getCurrentCode = () => {
    return (
      solutions[problem.id]?.[selectedLanguage] ||
      problem.starterCode[selectedLanguage]
    );
  };

  const setCurrentCode = (code: string) => {
    setSolutions((prev) => ({
      ...prev,
      [problem.id]: {
        ...prev[problem.id],
        [selectedLanguage]: code,
      },
    }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-500/10 text-green-500 border-green-500/30";
      case "Medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/30";
      case "Hard":
        return "bg-red-500/10 text-red-500 border-red-500/30";
      default:
        return "";
    }
  };

  const getSolvedCount = () => {
    return leetcodeProblems.filter((p) => {
      const sol = solutions[p.id];
      if (!sol) return false;
      return Object.values(sol).some(
        (code) => code !== p.starterCode.python && code !== p.starterCode.java
      );
    }).length;
  };

  const handleSubmit = () => {
    if (!user) return;

    const submissionData = {
      participantId: user.uid,
      roundId: 3,
      solutions: Object.fromEntries(
        leetcodeProblems.map((p) => [
          `problem${p.id}`,
          {
            title: p.title,
            code:
              solutions[p.id]?.[selectedLanguage] ||
              p.starterCode[selectedLanguage],
            language: selectedLanguage,
          },
        ])
      ),
      submittedAt: serverTimestamp(),
    };

    const ref = doc(
      firestore,
      "participants",
      user.uid,
      "submissions",
      "round3"
    );
    setDocumentNonBlocking(ref, submissionData, { merge: false });

    setIsSubmitted(true);
    toast({
      title: "✅ Round 3 Submitted!",
      description: "Your solutions have been saved successfully.",
    });
  };

  if (isSubmitted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-8 pb-8 space-y-4">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold">Round 3 Submitted!</h2>
            <p className="text-muted-foreground">
              Your solutions have been saved. You can view your results once the
              evaluation is complete.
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
          <Code2 className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">Round 3: Problem Solving</h1>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            {getSolvedCount()}/{leetcodeProblems.length} attempted
          </span>
          <Button onClick={handleSubmit} className="gap-2">
            <Send className="h-4 w-4" />
            Submit All
          </Button>
        </div>
      </div>

      {/* Problem Navigator */}
      <div className="flex items-center gap-2">
        {leetcodeProblems.map((p, idx) => {
          const hasSolution = solutions[p.id] && Object.entries(solutions[p.id]).some(
            ([lang, code]) => code !== p.starterCode[lang as DebugLanguage]
          );
          return (
            <Button
              key={p.id}
              variant={idx === currentProblemIndex ? "default" : hasSolution ? "secondary" : "outline"}
              size="sm"
              onClick={() => setCurrentProblemIndex(idx)}
              className={`w-10 h-10 p-0 ${
                hasSolution && idx !== currentProblemIndex ? "ring-2 ring-green-500/50" : ""
              }`}
            >
              {p.id}
            </Button>
          );
        })}
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[65vh]">
        {/* Left: Problem Description */}
        <Card className="flex flex-col overflow-hidden">
          <CardHeader className="pb-3 border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">{problem.title}</CardTitle>
              <Badge
                variant="outline"
                className={getDifficultyColor(problem.difficulty)}
              >
                {problem.difficulty}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex-1 overflow-y-auto pt-4 space-y-4">
            {/* Description */}
            <div className="prose prose-sm dark:prose-invert max-w-none">
              {problem.description.split("\n").map((line, i) => (
                <p key={i} className="mb-2">
                  {line.split("`").map((part, j) =>
                    j % 2 === 1 ? (
                      <code
                        key={j}
                        className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono"
                      >
                        {part}
                      </code>
                    ) : (
                      <span key={j}>{part}</span>
                    )
                  )}
                </p>
              ))}
            </div>

            {/* Examples */}
            <div className="space-y-3">
              {problem.examples.map((example, idx) => (
                <div
                  key={idx}
                  className="bg-muted/50 rounded-lg p-3 space-y-1 border"
                >
                  <p className="font-semibold text-sm">Example {idx + 1}:</p>
                  <p className="text-sm font-mono">
                    <span className="text-muted-foreground">Input: </span>
                    {example.input}
                  </p>
                  <p className="text-sm font-mono">
                    <span className="text-muted-foreground">Output: </span>
                    {example.output}
                  </p>
                  {example.explanation && (
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Explanation: </span>
                      {example.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Constraints */}
            <div>
              <p className="font-semibold text-sm mb-2">Constraints:</p>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                {problem.constraints.map((c, idx) => (
                  <li key={idx} className="font-mono">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Right: Code Editor */}
        <div className="flex flex-col gap-4">
          <Card className="flex flex-col flex-1 overflow-hidden">
            <CardHeader className="pb-3 pt-3 px-4 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Code Editor</h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Language:</span>
                  <Select
                    value={selectedLanguage}
                    onValueChange={(value) => setSelectedLanguage(value as DebugLanguage)}
                  >
                    <SelectTrigger className="w-[120px] h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {debugLanguages.map((lang) => (
                        <SelectItem key={lang.value} value={lang.value} className="text-xs">
                          {lang.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <div className="relative h-full">
                {/* Line numbers + textarea */}
                <div className="flex h-full min-h-[400px]">
                  <div className="bg-muted/30 py-3 px-2 text-right select-none border-r min-w-[3rem]">
                    {getCurrentCode()
                      .split("\n")
                      .map((_, i) => (
                        <div
                          key={i}
                          className="text-xs text-muted-foreground leading-6 font-mono"
                        >
                          {i + 1}
                        </div>
                      ))}
                  </div>
                  <textarea
                    value={getCurrentCode()}
                    onChange={(e) => setCurrentCode(e.target.value)}
                    className="flex-1 bg-transparent font-mono text-sm p-3 resize-none focus:outline-none leading-6 w-full"
                    spellCheck={false}
                    placeholder="Write your solution here..."
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bottom: Navigation + Actions */}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              disabled={currentProblemIndex === 0}
              onClick={() => setCurrentProblemIndex((i) => i - 1)}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </Button>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSolutions((prev) => ({
                    ...prev,
                    [problem.id]: {
                      ...prev[problem.id],
                      [selectedLanguage]:
                        problem.starterCode[selectedLanguage],
                    },
                  }));
                  toast({
                    title: "Code Reset",
                    description: "Starter code has been restored.",
                  });
                }}
                className="gap-1"
              >
                <AlertTriangle className="h-4 w-4" /> Reset
              </Button>
            </div>
            <Button
              variant="outline"
              size="sm"
              disabled={
                currentProblemIndex === leetcodeProblems.length - 1
              }
              onClick={() => setCurrentProblemIndex((i) => i + 1)}
              className="gap-1"
            >
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
