"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { debuggingProblems, debugLanguages } from "@/lib/mock-data";
import type { DebugLanguage } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { Bug, CheckCircle, Send, RotateCcw } from "lucide-react";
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

interface DebuggingRoundProps {
  roundId: 2;
}

/* ── File extension helper ── */
function fileExt(lang: DebugLanguage) {
  switch (lang) {
    case "python": return "solution.py";
    case "java": return "Solution.java";
    case "c": return "solution.c";
    case "cpp": return "solution.cpp";
  }
}

/* ── Inline code editor component with synced scrolling ── */
function CodeEditor({
  code,
  onChange,
  language,
  onReset,
}: {
  code: string;
  onChange: (val: string) => void;
  language: DebugLanguage;
  onReset: () => void;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineNumberRef = useRef<HTMLDivElement>(null);

  const lines = code.split("\n");
  const lineCount = lines.length;

  const handleScroll = useCallback(() => {
    if (textareaRef.current && lineNumberRef.current) {
      lineNumberRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const ta = e.currentTarget;
        const start = ta.selectionStart;
        const end = ta.selectionEnd;

        if (e.shiftKey) {
          const before = code.substring(0, start);
          const after = code.substring(end);
          const selectedText = code.substring(start, end);
          const lineStart = before.lastIndexOf("\n") + 1;
          const prefix = code.substring(lineStart, start);
          const fullSelection = prefix + selectedText;
          const dedented = fullSelection.replace(/^(  |\t)/gm, "");
          const diff = fullSelection.length - dedented.length;
          const newCode = code.substring(0, lineStart) + dedented + after;
          onChange(newCode);
          requestAnimationFrame(() => {
            ta.selectionStart = Math.max(lineStart, start - (prefix.length - prefix.replace(/^(  |\t)/, "").length));
            ta.selectionEnd = end - diff;
          });
        } else {
          const newCode = code.substring(0, start) + "  " + code.substring(end);
          onChange(newCode);
          requestAnimationFrame(() => {
            ta.selectionStart = ta.selectionEnd = start + 2;
          });
        }
      }
    },
    [code, onChange]
  );

  return (
    <div className="rounded-lg border overflow-hidden bg-[#1e1e1e]">
      {/* File header */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#2d2d2d] border-b border-[#404040]">
        <span className="text-xs font-medium text-[#cccccc] font-mono">
          {fileExt(language)}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="h-7 text-xs gap-1 text-[#cccccc] hover:text-white hover:bg-[#404040]"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </Button>
      </div>

      {/* Editor area */}
      <div className="relative flex" style={{ height: `${Math.max(250, lineCount * 24 + 32)}px` }}>
        {/* Line numbers */}
        <div
          ref={lineNumberRef}
          className="flex-shrink-0 overflow-hidden select-none bg-[#1e1e1e] border-r border-[#404040]"
          style={{ width: "3.5rem" }}
        >
          <div className="py-3 pr-3 pl-2">
            {Array.from({ length: lineCount }, (_, i) => (
              <div
                key={i}
                className="text-right font-mono text-[#858585] leading-6"
                style={{ fontSize: "13px" }}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-[#d4d4d4] caret-white resize-none outline-none p-3 font-mono leading-6 overflow-auto"
          style={{
            fontSize: "13px",
            tabSize: 2,
            whiteSpace: "pre",
            overflowWrap: "normal",
            wordBreak: "keep-all",
          }}
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="off"
          data-gramm="false"
        />
      </div>
    </div>
  );
}

/* ── Main component ── */
export default function DebuggingRound({ roundId }: DebuggingRoundProps) {
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  // Track chosen language and code for each problem independently
  const [langMap, setLangMap] = useState<Record<number, DebugLanguage>>(() => {
    const m: Record<number, DebugLanguage> = {};
    debuggingProblems.forEach((p) => { m[p.id] = "python"; });
    return m;
  });
  const [codeMap, setCodeMap] = useState<Record<number, string>>(() => {
    const m: Record<number, string> = {};
    debuggingProblems.forEach((p) => { m[p.id] = p.code["python"]; });
    return m;
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check existing submission
  const submissionRef = useMemoFirebase(
    () => user ? doc(firestore, "participants", user.uid, "submissions", "round2") : null,
    [firestore, user]
  );
  const { data: existingSubmission } = useDoc(submissionRef);

  useEffect(() => {
    if (existingSubmission) setIsSubmitted(true);
  }, [existingSubmission]);

  // Anti-cheat: disable copy/paste, monitor tab switches
  useEffect(() => {
    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault();
      toast({
        title: "Action Disabled",
        description: "Copy/paste is disabled for this round.",
        variant: "destructive",
      });
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        toast({
          title: "⚠️ Tab Switch Detected",
          description: "Switching tabs is prohibited and is being monitored.",
          variant: "destructive",
        });
      }
    };

    document.addEventListener("copy", handleCopy);
    document.addEventListener("paste", handleCopy);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("copy", handleCopy);
      document.removeEventListener("paste", handleCopy);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [toast]);

  const updateCode = (problemId: number, newCode: string) => {
    setCodeMap((prev) => ({ ...prev, [problemId]: newCode }));
  };

  const handleLanguageChange = (problemId: number, lang: DebugLanguage) => {
    const problem = debuggingProblems.find((p) => p.id === problemId);
    if (problem) {
      setLangMap((prev) => ({ ...prev, [problemId]: lang }));
      setCodeMap((prev) => ({ ...prev, [problemId]: problem.code[lang] }));
      toast({
        title: "Language Changed",
        description: `Switched to ${debugLanguages.find(l => l.value === lang)?.label} for "${problem.title}".`,
      });
    }
  };

  const handleReset = (problemId: number) => {
    const problem = debuggingProblems.find((p) => p.id === problemId);
    if (problem) {
      const currentLang = langMap[problemId];
      setCodeMap((prev) => ({ ...prev, [problemId]: problem.code[currentLang] }));
      toast({
        title: "Code Reset",
        description: `"${problem.title}" has been restored to original.`,
      });
    }
  };

  const handleSubmit = () => {
    if (!user) return;

    const solutions: Record<string, { title: string; code: string; language: string }> = {};
    debuggingProblems.forEach((p) => {
      solutions[`problem${p.id}`] = {
        title: p.title,
        code: codeMap[p.id] ?? p.code[langMap[p.id]],
        language: langMap[p.id],
      };
    });

    const ref = doc(firestore, "participants", user.uid, "submissions", "round2");
    setDocumentNonBlocking(ref, {
      participantId: user.uid,
      roundId: 2,
      solutions,
      submittedAt: serverTimestamp(),
    }, { merge: false });

    setIsSubmitted(true);
    toast({
      title: "✅ Round 2 Submitted!",
      description: "Your debugging solutions have been saved.",
    });
  };

  if (isSubmitted) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-8 pb-8 space-y-4">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold">Round 2 Submitted!</h2>
            <p className="text-muted-foreground">
              Your debugging solutions have been saved. Proceed to the next
              round from the dashboard.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bug className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">Round 2: Debugging</h1>
        </div>
        <Button onClick={handleSubmit} className="gap-2">
          <Send className="h-4 w-4" />
          Submit Round
        </Button>
      </div>

      <p className="text-sm text-muted-foreground">
        Find and fix the bugs in both problems below. Copy/paste is disabled and
        tab switching is monitored.
      </p>

      {/* Render each problem as its own card */}
      {debuggingProblems.map((problem, idx) => (
        <Card key={problem.id}>
          <CardContent className="pt-6 space-y-4">
            {/* Problem header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="text-lg font-semibold">
                  Question {idx + 1}
                </span>
                <Badge variant="default">
                  {debugLanguages.find(l => l.value === langMap[problem.id])?.label}
                </Badge>
              </div>
              
              {/* Language selector */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Language:</span>
                <Select
                  value={langMap[problem.id]}
                  onValueChange={(value) => handleLanguageChange(problem.id, value as DebugLanguage)}
                >
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {debugLanguages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Description */}
            <div className="bg-muted/50 rounded-lg p-4 border">
              <h3 className="font-semibold text-base mb-2">{problem.title}</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {problem.description}
              </p>
            </div>

            {/* Code editor */}
            <CodeEditor
              code={codeMap[problem.id] ?? problem.code[langMap[problem.id]]}
              onChange={(val) => updateCode(problem.id, val)}
              language={langMap[problem.id]}
              onReset={() => handleReset(problem.id)}
            />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
