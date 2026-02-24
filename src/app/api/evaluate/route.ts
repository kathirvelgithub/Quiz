import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { debuggingProblems, leetcodeProblems } from "@/lib/mock-data";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || "");

/* ─── Round 2: Evaluate debugging solutions ─── */
async function evaluateDebugging(
    solutions: Record<string, { title: string; code: string; language: string }>
): Promise<{
    score: number;
    maxScore: number;
    problemResults: Record<string, { score: number; maxScore: number; feedback: string }>;
}> {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const maxPerProblem = 15;
    const problemResults: Record<string, { score: number; maxScore: number; feedback: string }> = {};
    let totalScore = 0;

    for (const [key, sol] of Object.entries(solutions)) {
        const problemId = parseInt(key.replace("problem", ""));
        const original = debuggingProblems.find((p) => p.id === problemId);

        const prompt = `You are an expert coding instructor evaluating a student's debugging solution.

ORIGINAL BUGGY CODE (${sol.language}):
\`\`\`${sol.language}
${original?.code || "N/A"}
\`\`\`

BUG DESCRIPTION:
${original?.description || "N/A"}

STUDENT'S FIXED CODE:
\`\`\`${sol.language}
${sol.code}
\`\`\`

Evaluate the student's fix. Score from 0-${maxPerProblem}:
- 0: No changes or made it worse
- 1-3: Attempted but incorrect fix
- 4-6: Partially correct fix
- 7-9: Fix works but not ideal approach
- 10-12: Good fix with minor issues
- 13-15: Perfect fix

Respond ONLY in this exact JSON format (no markdown, no code blocks):
{"score": <number>, "feedback": "<1-2 sentence feedback>"}`;

        try {
            const result = await model.generateContent(prompt);
            const text = result.response.text().trim();
            // Clean up potential markdown code blocks
            const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
            const parsed = JSON.parse(cleaned);
            const score = Math.min(maxPerProblem, Math.max(0, parsed.score || 0));
            problemResults[key] = { score, maxScore: maxPerProblem, feedback: parsed.feedback || "" };
            totalScore += score;
        } catch (e) {
            problemResults[key] = { score: 0, maxScore: maxPerProblem, feedback: "AI evaluation failed." };
        }
    }

    return { score: totalScore, maxScore: Object.keys(solutions).length * maxPerProblem, problemResults };
}

/* ─── Round 3: Evaluate LeetCode solutions ─── */
async function evaluateLeetcode(
    solutions: Record<string, { code: string; language: string }>
): Promise<{
    score: number;
    maxScore: number;
    problemResults: Record<string, { score: number; maxScore: number; feedback: string }>;
}> {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const maxPerProblem = 10;
    const problemResults: Record<string, { score: number; maxScore: number; feedback: string }> = {};
    let totalScore = 0;

    for (const [key, sol] of Object.entries(solutions)) {
        const problemId = parseInt(key.replace("problem", ""));
        const problem = leetcodeProblems.find((p) => p.id === problemId);

        if (!problem) {
            problemResults[key] = { score: 0, maxScore: maxPerProblem, feedback: "Problem not found." };
            continue;
        }

        const examplesStr = problem.examples
            .map((e) => `  Input: ${e.input} → Output: ${e.output}${e.explanation ? ` (${e.explanation})` : ""}`)
            .join("\n");

        const prompt = `You are an expert coding instructor evaluating a student's LeetCode solution.

PROBLEM: ${problem.title} (${problem.difficulty})
${problem.description}

Examples:
${examplesStr}

Constraints: ${problem.constraints.join(", ")}

STUDENT'S SOLUTION (${sol.language}):
\`\`\`${sol.language}
${sol.code}
\`\`\`

Evaluate the student's solution. Score from 0-${maxPerProblem}:
- 0: No attempt or just starter code
- 1-2: Attempted but fundamentally wrong approach
- 3-4: Partial solution, handles some cases
- 5-6: Works for basic cases but fails edge cases
- 7-8: Correct solution but suboptimal time/space complexity
- 9: Correct and efficient solution with minor style issues
- 10: Perfect solution — correct, efficient, clean code

Check if the code:
1. Correctly solves the problem for all examples
2. Handles edge cases (empty input, single element, etc.)
3. Has reasonable time/space complexity
4. Is clean and readable

Respond ONLY in this exact JSON format (no markdown, no code blocks):
{"score": <number>, "feedback": "<2-3 sentence feedback covering correctness, efficiency, and any issues>"}`;

        try {
            const result = await model.generateContent(prompt);
            const text = result.response.text().trim();
            const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
            const parsed = JSON.parse(cleaned);
            const score = Math.min(maxPerProblem, Math.max(0, parsed.score || 0));
            problemResults[key] = { score, maxScore: maxPerProblem, feedback: parsed.feedback || "" };
            totalScore += score;
        } catch (e) {
            problemResults[key] = { score: 0, maxScore: maxPerProblem, feedback: "AI evaluation failed." };
        }
    }

    return { score: totalScore, maxScore: Object.keys(solutions).length * maxPerProblem, problemResults };
}

/* ─── API handler ─── */
export async function POST(req: NextRequest) {
    try {
        if (!process.env.GOOGLE_GEMINI_API_KEY) {
            return NextResponse.json(
                { error: "GOOGLE_GEMINI_API_KEY not configured in .env.local" },
                { status: 500 }
            );
        }

        const body = await req.json();
        const { round, solutions } = body;

        if (!round || !solutions) {
            return NextResponse.json(
                { error: "Missing 'round' or 'solutions' in request body" },
                { status: 400 }
            );
        }

        let result;
        if (round === 2) {
            result = await evaluateDebugging(solutions);
        } else if (round === 3) {
            result = await evaluateLeetcode(solutions);
        } else {
            return NextResponse.json({ error: "Invalid round. Use 2 or 3." }, { status: 400 });
        }

        return NextResponse.json(result);
    } catch (error: unknown) {
        console.error("AI evaluation error:", error);
        return NextResponse.json(
            { error: "AI evaluation failed", details: String(error) },
            { status: 500 }
        );
    }
}
