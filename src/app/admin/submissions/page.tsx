"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    FileCheck, Clock, ChevronDown, ChevronRight, CheckCircle, XCircle,
    Search, Eye, Save, ArrowLeft, Sparkles, Loader2,
} from "lucide-react";
import { useFirestore } from "@/firebase";
import { useMemoFirebase } from "@/firebase/provider";
import { useCollection } from "@/firebase/firestore/use-collection";
import { collection, doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { aptitudeQuestions, debuggingProblems, leetcodeProblems } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

/* ────────────────────────────────────────
   Types
   ──────────────────────────────────────── */

interface Participant {
    id: string;
    name: string;
    email: string;
    college: string;
}

interface SubmissionMap {
    round1?: Record<string, unknown> | null;
    round2?: Record<string, unknown> | null;
    round3?: Record<string, unknown> | null;
}

/* ────────────────────────────────────────
   Auto-evaluate Round 1 (MCQ)
   ──────────────────────────────────────── */

const R1_MAX = 40;
const R2_MAX = 30;
const R3_MAX = 30;
const TOTAL_MAX = 100;

function autoScoreRound1(submission: Record<string, unknown> | null | undefined): {
    correct: number;
    total: number;
    scaledScore: number;
    details: { qId: number; selected: string; correct: string; isCorrect: boolean }[];
} {
    const total = aptitudeQuestions.length;
    if (!submission) return { correct: 0, total, scaledScore: 0, details: [] };

    const answers = (submission.answers ?? {}) as Record<string, string>;
    const details: { qId: number; selected: string; correct: string; isCorrect: boolean }[] = [];
    let correct = 0;

    aptitudeQuestions.forEach((q) => {
        const selected = answers[String(q.id)] ?? "";
        const isCorrect = selected === q.answer;
        if (isCorrect) correct++;
        details.push({ qId: q.id, selected, correct: q.answer, isCorrect });
    });

    const scaledScore = Math.round((correct / total) * R1_MAX * 10) / 10;
    return { correct, total, scaledScore, details };
}

/* ────────────────────────────────────────
   Participant Detail View
   ──────────────────────────────────────── */

function ParticipantDetail({
    participant,
    submissions,
    onBack,
}: {
    participant: Participant;
    submissions: SubmissionMap;
    onBack: () => void;
}) {
    const { toast } = useToast();
    const firestore = useFirestore();
    const r1 = autoScoreRound1(submissions.round1);

    // Manual scores for R2 & R3
    const [r2Score, setR2Score] = useState("");
    const [r3Score, setR3Score] = useState("");
    const [r2Feedback, setR2Feedback] = useState("");
    const [r3Feedback, setR3Feedback] = useState("");
    const [savingResult, setSavingResult] = useState(false);

    // AI evaluation state
    const [aiEvaluating, setAiEvaluating] = useState<2 | 3 | null>(null);
    const [r2AiResults, setR2AiResults] = useState<Record<string, { score: number; maxScore: number; feedback: string }> | null>(null);
    const [r3AiResults, setR3AiResults] = useState<Record<string, { score: number; maxScore: number; feedback: string }> | null>(null);

    const handleAiEvaluate = async (round: 2 | 3) => {
        const sub = round === 2 ? submissions.round2 : submissions.round3;
        if (!sub) return;

        setAiEvaluating(round);
        try {
            const solutions = sub.solutions as Record<string, unknown> | undefined;
            if (!solutions) {
                toast({ title: "Error", description: "No solutions found to evaluate.", variant: "destructive" });
                return;
            }

            const res = await fetch("/api/evaluate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ round, solutions }),
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || "API request failed");
            }

            const data = await res.json();

            if (round === 2) {
                setR2AiResults(data.problemResults);
                setR2Score(String(data.score));
                const feedbackParts = Object.values(data.problemResults as Record<string, { feedback: string }>)
                    .map((r) => r.feedback).filter(Boolean);
                setR2Feedback(feedbackParts.join(" | "));
            } else {
                setR3AiResults(data.problemResults);
                setR3Score(String(data.score));
                const feedbackParts = Object.values(data.problemResults as Record<string, { feedback: string }>)
                    .map((r) => r.feedback).filter(Boolean);
                setR3Feedback(feedbackParts.join(" | "));
            }

            toast({ title: "AI Evaluation Complete", description: `Round ${round} scored by Gemini AI.` });
        } catch (err) {
            toast({ title: "AI Evaluation Failed", description: String(err), variant: "destructive" });
        } finally {
            setAiEvaluating(null);
        }
    };

    // Load existing results
    useEffect(() => {
        const loadResults = async () => {
            try {
                const resDoc = await getDoc(doc(firestore, "participants", participant.id, "results", "evaluation"));
                if (resDoc.exists()) {
                    const d = resDoc.data();
                    setR2Score(String(d.round2Score ?? ""));
                    setR3Score(String(d.round3Score ?? ""));
                    setR2Feedback(d.round2Feedback ?? "");
                    setR3Feedback(d.round3Feedback ?? "");
                }
            } catch { /* ignore */ }
        };
        loadResults();
    }, [firestore, participant.id]);

    const handleSaveEvaluation = async () => {
        setSavingResult(true);
        try {
            const ref = doc(firestore, "participants", participant.id, "results", "evaluation");
            await setDoc(ref, {
                participantId: participant.id,
                round1Correct: r1.correct,
                round1Total: r1.total,
                round1Score: r1.scaledScore,
                round1Max: R1_MAX,
                round2Score: r2Score ? Number(r2Score) : null,
                round2Max: R2_MAX,
                round2Feedback: r2Feedback,
                round3Score: r3Score ? Number(r3Score) : null,
                round3Max: R3_MAX,
                round3Feedback: r3Feedback,
                totalScore: r1.scaledScore + (r2Score ? Number(r2Score) : 0) + (r3Score ? Number(r3Score) : 0),
                totalMax: TOTAL_MAX,
                evaluatedAt: serverTimestamp(),
            }, { merge: true });
            toast({ title: "Evaluation Saved", description: `Results saved for ${participant.name}.` });
        } catch (err) {
            toast({ title: "Error", description: "Failed to save evaluation.", variant: "destructive" });
        } finally {
            setSavingResult(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" onClick={onBack}>
                    <ArrowLeft className="h-5 w-5" />
                </Button>
                <div>
                    <h2 className="text-xl font-bold font-headline">{participant.name}</h2>
                    <p className="text-sm text-muted-foreground">{participant.email} &middot; {participant.college}</p>
                </div>
            </div>

            <Tabs defaultValue="round1">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="round1">
                        Round 1 — Aptitude
                        <Badge className="ml-2" variant={r1.correct === r1.total ? "default" : "secondary"}>
                            {r1.scaledScore}/{R1_MAX}
                        </Badge>
                    </TabsTrigger>
                    <TabsTrigger value="round2">Round 2 — Debug</TabsTrigger>
                    <TabsTrigger value="round3">Round 3 — LeetCode</TabsTrigger>
                </TabsList>

                {/* ── Round 1 ── */}
                <TabsContent value="round1" className="mt-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">
                                Aptitude Auto-Evaluation — {r1.correct}/{r1.total} correct ({r1.scaledScore}/{R1_MAX} marks)
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {!submissions.round1 ? (
                                <p className="text-muted-foreground text-sm">Not submitted yet.</p>
                            ) : (
                                <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
                                    {r1.details.map((d) => {
                                        const q = aptitudeQuestions.find((q) => q.id === d.qId)!;
                                        return (
                                            <div
                                                key={d.qId}
                                                className={`p-3 rounded-lg border text-sm ${d.isCorrect ? "bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-900" : "bg-red-50 border-red-200 dark:bg-red-950/30 dark:border-red-900"}`}
                                            >
                                                <div className="flex items-start gap-2">
                                                    {d.isCorrect ? (
                                                        <CheckCircle className="h-4 w-4 mt-0.5 text-green-600 flex-shrink-0" />
                                                    ) : (
                                                        <XCircle className="h-4 w-4 mt-0.5 text-red-600 flex-shrink-0" />
                                                    )}
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium">Q{d.qId}: {q.question.split("\n")[0]}</p>
                                                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                                                            <span>
                                                                Selected: <span className={d.isCorrect ? "text-green-700 dark:text-green-400 font-semibold" : "text-red-700 dark:text-red-400 font-semibold"}>
                                                                    {d.selected || "(no answer)"}
                                                                </span>
                                                            </span>
                                                            {!d.isCorrect && (
                                                                <span>
                                                                    Correct: <span className="text-green-700 dark:text-green-400 font-semibold">{d.correct}</span>
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* ── Round 2 ── */}
                <TabsContent value="round2" className="mt-4">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-base">Debugging Submissions</CardTitle>
                                {submissions.round2 && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="gap-2"
                                        disabled={aiEvaluating !== null}
                                        onClick={() => handleAiEvaluate(2)}
                                    >
                                        {aiEvaluating === 2 ? (
                                            <><Loader2 className="h-4 w-4 animate-spin" /> Evaluating...</>
                                        ) : (
                                            <><Sparkles className="h-4 w-4" /> AI Evaluate</>
                                        )}
                                    </Button>
                                )}
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {!submissions.round2 ? (
                                <p className="text-muted-foreground text-sm">Not submitted yet.</p>
                            ) : (() => {
                                const sub = submissions.round2!;
                                const solutions = sub.solutions as Record<string, { title: string; code: string; language: string }> | undefined;

                                // Handle both new structure (solutions map) and old (pythonCode/javaCode)
                                if (solutions) {
                                    return Object.entries(solutions).map(([key, sol]) => (
                                        <div key={key} className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <Badge variant={sol.language === "python" ? "default" : "secondary"}>
                                                    {sol.language === "python" ? "Python" : "Java"}
                                                </Badge>
                                                <span className="font-medium text-sm">{sol.title}</span>
                                            </div>
                                            <pre className="bg-[#1e1e1e] text-[#d4d4d4] rounded-lg p-4 text-sm font-mono overflow-x-auto whitespace-pre max-h-64 overflow-y-auto">
                                                {sol.code}
                                            </pre>
                                        </div>
                                    ));
                                } else {
                                    // Legacy: pythonCode / javaCode
                                    return (
                                        <>
                                            {sub.pythonCode && (
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <Badge>Python</Badge>
                                                        <span className="font-medium text-sm">Python Solution</span>
                                                    </div>
                                                    <pre className="bg-[#1e1e1e] text-[#d4d4d4] rounded-lg p-4 text-sm font-mono overflow-x-auto whitespace-pre max-h-64 overflow-y-auto">
                                                        {sub.pythonCode as string}
                                                    </pre>
                                                </div>
                                            )}
                                            {sub.javaCode && (
                                                <div className="space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <Badge variant="secondary">Java</Badge>
                                                        <span className="font-medium text-sm">Java Solution</span>
                                                    </div>
                                                    <pre className="bg-[#1e1e1e] text-[#d4d4d4] rounded-lg p-4 text-sm font-mono overflow-x-auto whitespace-pre max-h-64 overflow-y-auto">
                                                        {sub.javaCode as string}
                                                    </pre>
                                                </div>
                                            )}
                                        </>
                                    );
                                }
                            })()}

                            {/* AI results for R2 */}
                            {r2AiResults && (
                                <>
                                    <Separator />
                                    <div className="space-y-2">
                                        <h4 className="text-sm font-semibold flex items-center gap-2"><Sparkles className="h-4 w-4 text-yellow-500" /> AI Evaluation Results</h4>
                                        {Object.entries(r2AiResults).map(([key, res]) => (
                                            <div key={key} className="p-3 bg-muted/50 rounded-lg border text-sm">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-medium">{key}</span>
                                                    <Badge variant={res.score >= res.maxScore * 0.7 ? "default" : "destructive"}>
                                                        {res.score}/{res.maxScore}
                                                    </Badge>
                                                </div>
                                                <p className="text-muted-foreground mt-1 text-xs">{res.feedback}</p>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {submissions.round2 && (
                                <>
                                    <Separator />
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-sm font-medium mb-1 block">Score (out of {R2_MAX})</label>
                                            <Input
                                                type="number"
                                                min={0}
                                                max={R2_MAX}
                                                placeholder={`0-${R2_MAX}`}
                                                value={r2Score}
                                                onChange={(e) => setR2Score(e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-1 block">Feedback</label>
                                            <Input
                                                placeholder="Optional feedback..."
                                                value={r2Feedback}
                                                onChange={(e) => setR2Feedback(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* ── Round 3 ── */}
                <TabsContent value="round3" className="mt-4">
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-base">LeetCode Submissions</CardTitle>
                                {submissions.round3 && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="gap-2"
                                        disabled={aiEvaluating !== null}
                                        onClick={() => handleAiEvaluate(3)}
                                    >
                                        {aiEvaluating === 3 ? (
                                            <><Loader2 className="h-4 w-4 animate-spin" /> Evaluating...</>
                                        ) : (
                                            <><Sparkles className="h-4 w-4" /> AI Evaluate</>
                                        )}
                                    </Button>
                                )}
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {!submissions.round3 ? (
                                <p className="text-muted-foreground text-sm">Not submitted yet.</p>
                            ) : (() => {
                                const sub = submissions.round3!;
                                const solutions = sub.solutions as Record<string, { code: string; language: string }> | undefined;

                                if (solutions) {
                                    return Object.entries(solutions).map(([key, sol]) => {
                                        const problemNum = parseInt(key.replace("problem", ""));
                                        const problem = leetcodeProblems.find((p) => p.id === problemNum);
                                        return (
                                            <div key={key} className="space-y-2">
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="outline">{sol.language}</Badge>
                                                    <span className="font-medium text-sm">
                                                        {problem?.title ?? `Problem ${problemNum}`}
                                                    </span>
                                                    {problem && (
                                                        <Badge variant="secondary" className="text-xs">{problem.difficulty}</Badge>
                                                    )}
                                                </div>
                                                <pre className="bg-[#1e1e1e] text-[#d4d4d4] rounded-lg p-4 text-sm font-mono overflow-x-auto whitespace-pre max-h-64 overflow-y-auto">
                                                    {sol.code}
                                                </pre>
                                            </div>
                                        );
                                    });
                                }
                                return <p className="text-sm text-muted-foreground">Submission data format unrecognized.</p>;
                            })()}

                            {/* AI results for R3 */}
                            {r3AiResults && (
                                <>
                                    <Separator />
                                    <div className="space-y-2">
                                        <h4 className="text-sm font-semibold flex items-center gap-2"><Sparkles className="h-4 w-4 text-yellow-500" /> AI Evaluation Results</h4>
                                        {Object.entries(r3AiResults).map(([key, res]) => (
                                            <div key={key} className="p-3 bg-muted/50 rounded-lg border text-sm">
                                                <div className="flex items-center justify-between">
                                                    <span className="font-medium">{key}</span>
                                                    <Badge variant={res.score >= res.maxScore * 0.7 ? "default" : "destructive"}>
                                                        {res.score}/{res.maxScore}
                                                    </Badge>
                                                </div>
                                                <p className="text-muted-foreground mt-1 text-xs">{res.feedback}</p>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}

                            {submissions.round3 && (
                                <>
                                    <Separator />
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-sm font-medium mb-1 block">Score (out of {R3_MAX})</label>
                                            <Input
                                                type="number"
                                                min={0}
                                                max={R3_MAX}
                                                placeholder={`0-${R3_MAX}`}
                                                value={r3Score}
                                                onChange={(e) => setR3Score(e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-1 block">Feedback</label>
                                            <Input
                                                placeholder="Optional feedback..."
                                                value={r3Feedback}
                                                onChange={(e) => setR3Feedback(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {/* Save evaluation button */}
            <div className="flex justify-end">
                <Button onClick={handleSaveEvaluation} disabled={savingResult} className="gap-2">
                    <Save className="h-4 w-4" />
                    {savingResult ? "Saving..." : "Save Evaluation"}
                </Button>
            </div>
        </div>
    );
}

/* ────────────────────────────────────────
   Main Submissions Page
   ──────────────────────────────────────── */

export default function SubmissionsPage() {
    const firestore = useFirestore();
    const { toast } = useToast();

    const participantsRef = useMemoFirebase(
        () => collection(firestore, "participants"),
        [firestore]
    );
    const { data: participantsList, isLoading: loading } = useCollection(participantsRef);

    const participants = (participantsList || []).map((p) => ({
        id: p.id as string,
        name: (p as Record<string, unknown>).name as string || "Unknown",
        email: (p as Record<string, unknown>).email as string || "",
        college: (p as Record<string, unknown>).college as string || "",
    })) as Participant[];

    // Track loaded submissions per participant
    const [submissionsMap, setSubmissionsMap] = useState<Record<string, SubmissionMap>>({});
    const [loadingSubmissions, setLoadingSubmissions] = useState<Record<string, boolean>>({});
    const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

    // Load submissions for a participant
    const loadSubmissions = useCallback(async (pid: string) => {
        if (submissionsMap[pid]) return; // already loaded
        setLoadingSubmissions((prev) => ({ ...prev, [pid]: true }));
        try {
            const [r1Snap, r2Snap, r3Snap] = await Promise.all([
                getDoc(doc(firestore, "participants", pid, "submissions", "round1")),
                getDoc(doc(firestore, "participants", pid, "submissions", "round2")),
                getDoc(doc(firestore, "participants", pid, "submissions", "round3")),
            ]);
            setSubmissionsMap((prev) => ({
                ...prev,
                [pid]: {
                    round1: r1Snap.exists() ? r1Snap.data() : null,
                    round2: r2Snap.exists() ? r2Snap.data() : null,
                    round3: r3Snap.exists() ? r3Snap.data() : null,
                },
            }));
        } catch {
            toast({ title: "Error", description: "Failed to load submissions.", variant: "destructive" });
        } finally {
            setLoadingSubmissions((prev) => ({ ...prev, [pid]: false }));
        }
    }, [firestore, submissionsMap, toast]);

    const handleToggleExpand = (p: Participant) => {
        if (expandedId === p.id) {
            setExpandedId(null);
        } else {
            setExpandedId(p.id);
            loadSubmissions(p.id);
        }
    };

    const handleViewDetail = (p: Participant) => {
        loadSubmissions(p.id);
        setSelectedParticipant(p);
    };

    // Filter
    const filtered = participants.filter((p) => {
        const q = searchQuery.toLowerCase();
        return p.name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || p.college.toLowerCase().includes(q);
    });

    // If viewing detail
    if (selectedParticipant) {
        return (
            <ParticipantDetail
                participant={selectedParticipant}
                submissions={submissionsMap[selectedParticipant.id] || {}}
                onBack={() => setSelectedParticipant(null)}
            />
        );
    }

    // Submission status badge
    const statusBadge = (sub: SubmissionMap | undefined, round: "round1" | "round2" | "round3") => {
        if (!sub) return <Badge variant="outline" className="text-xs">—</Badge>;
        const data = sub[round];
        if (!data) return <Badge variant="outline" className="text-xs">Not Submitted</Badge>;
        if ((data as Record<string, unknown>).autoSubmitted) return <Badge variant="destructive" className="text-xs">Auto-submitted</Badge>;
        return <Badge className="text-xs bg-green-600">Submitted</Badge>;
    };

    const r1ScoreBadge = (sub: SubmissionMap | undefined) => {
        if (!sub?.round1) return null;
        const { scaledScore } = autoScoreRound1(sub.round1);
        return <span className="text-xs font-semibold ml-1">({scaledScore}/{R1_MAX})</span>;
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="flex items-center gap-2">
                            <FileCheck className="h-5 w-5" />
                            <CardTitle className="font-headline">Submissions & Evaluation</CardTitle>
                        </div>
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search participants..."
                                className="pl-9"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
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
                            <Clock className="h-12 w-12 mx-auto mb-3 text-muted-foreground/50" />
                            <p>
                                {participants.length === 0
                                    ? "No participants yet. Submissions will appear once participants register."
                                    : "No participants match your search."}
                            </p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-8"></TableHead>
                                    <TableHead>#</TableHead>
                                    <TableHead>Participant</TableHead>
                                    <TableHead>College</TableHead>
                                    <TableHead className="text-center">R1 (Aptitude)</TableHead>
                                    <TableHead className="text-center">R2 (Debug)</TableHead>
                                    <TableHead className="text-center">R3 (LeetCode)</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filtered.map((p, index) => {
                                    const sub = submissionsMap[p.id];
                                    const isExpanded = expandedId === p.id;
                                    const isLoadingSub = loadingSubmissions[p.id];

                                    return (
                                        <React.Fragment key={p.id}>
                                            <TableRow
                                                className="cursor-pointer hover:bg-muted/50"
                                                onClick={() => handleToggleExpand(p)}
                                            >
                                                <TableCell className="px-2">
                                                    {isExpanded ? (
                                                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                                    ) : (
                                                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                                    )}
                                                </TableCell>
                                                <TableCell className="font-medium">{index + 1}</TableCell>
                                                <TableCell>
                                                    <div>
                                                        <p className="font-medium">{p.name}</p>
                                                        <p className="text-xs text-muted-foreground">{p.email}</p>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-sm">{p.college}</TableCell>
                                                <TableCell className="text-center">
                                                    {statusBadge(sub, "round1")}
                                                    {r1ScoreBadge(sub)}
                                                </TableCell>
                                                <TableCell className="text-center">
                                                    {statusBadge(sub, "round2")}
                                                </TableCell>
                                                <TableCell className="text-center">
                                                    {statusBadge(sub, "round3")}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="gap-1"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleViewDetail(p);
                                                        }}
                                                    >
                                                        <Eye className="h-3.5 w-3.5" /> View
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                            {isExpanded && (
                                                <TableRow>
                                                    <TableCell colSpan={8} className="bg-muted/30 px-6 py-3">
                                                        {isLoadingSub ? (
                                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                                <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                                                                Loading submissions...
                                                            </div>
                                                        ) : !sub ? (
                                                            <p className="text-sm text-muted-foreground">Click to load submission data.</p>
                                                        ) : (
                                                            <div className="grid grid-cols-3 gap-4 text-sm">
                                                                <div>
                                                                    <p className="font-medium mb-1">Round 1 — Aptitude</p>
                                                                    {sub.round1 ? (
                                                                        <p className="text-green-600 dark:text-green-400">
                                                                            Score: {autoScoreRound1(sub.round1).scaledScore}/{R1_MAX}
                                                                        </p>
                                                                    ) : (
                                                                        <p className="text-muted-foreground">Not submitted</p>
                                                                    )}
                                                                </div>
                                                                <div>
                                                                    <p className="font-medium mb-1">Round 2 — Debugging</p>
                                                                    {sub.round2 ? (
                                                                        <p className="text-green-600 dark:text-green-400">
                                                                            Submitted
                                                                            {(sub.round2 as Record<string, unknown>).autoSubmitted ? " (auto)" : ""}
                                                                        </p>
                                                                    ) : (
                                                                        <p className="text-muted-foreground">Not submitted</p>
                                                                    )}
                                                                </div>
                                                                <div>
                                                                    <p className="font-medium mb-1">Round 3 — LeetCode</p>
                                                                    {sub.round3 ? (
                                                                        <p className="text-green-600 dark:text-green-400">
                                                                            Submitted
                                                                            {(sub.round3 as Record<string, unknown>).autoSubmitted ? " (auto)" : ""}
                                                                        </p>
                                                                    ) : (
                                                                        <p className="text-muted-foreground">Not submitted</p>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </React.Fragment>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
