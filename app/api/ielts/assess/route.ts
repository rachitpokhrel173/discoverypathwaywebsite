import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod/v4";
import { WRITING_TASK_1, WRITING_TASK_2 } from "@/data/ielts/writingSpeaking";
import type { CriterionScore, SpeakingAssessment, TaskAssessment, WritingAssessment } from "@/data/ielts/types";
import { roundBand } from "@/lib/ielts/scoring";

export const runtime = "nodejs";
export const maxDuration = 60;

/* ------------------------------------------------------------------ */
/*  Rate limiting (per instance, like the contact route)                */
/* ------------------------------------------------------------------ */

const requestLog = new Map<string, number[]>();
const WINDOW_MS = 10 * 60_000;
const MAX_REQUESTS = 6;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

/* ------------------------------------------------------------------ */
/*  Request and response schemas                                        */
/* ------------------------------------------------------------------ */

const RequestSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("writing"),
    task1: z.string().max(8000),
    task2: z.string().max(12000),
  }),
  z.object({
    kind: z.literal("speaking"),
    answers: z
      .array(
        z.object({
          part: z.union([z.literal(1), z.literal(2), z.literal(3)]),
          question: z.string().max(600),
          transcript: z.string().max(6000),
          seconds: z.number().min(0).max(600),
        })
      )
      .min(1)
      .max(20),
  }),
]);

const Criterion = z.object({ band: z.number(), comment: z.string() });
const Feedback = { strengths: z.array(z.string()), improvements: z.array(z.string()) };

const WritingOutput = z.object({
  task1: z.object({
    taskAchievement: Criterion,
    coherenceCohesion: Criterion,
    lexicalResource: Criterion,
    grammaticalRange: Criterion,
    ...Feedback,
  }),
  task2: z.object({
    taskResponse: Criterion,
    coherenceCohesion: Criterion,
    lexicalResource: Criterion,
    grammaticalRange: Criterion,
    ...Feedback,
  }),
  summary: z.string(),
});

const SpeakingOutput = z.object({
  fluencyCoherence: Criterion,
  lexicalResource: Criterion,
  grammaticalRange: Criterion,
  pronunciation: Criterion,
  ...Feedback,
  summary: z.string(),
});

/* ------------------------------------------------------------------ */
/*  Prompts                                                             */
/* ------------------------------------------------------------------ */

const SYSTEM = `You are an experienced, certified IELTS examiner marking a practice test for a student preparing for study abroad. Mark strictly against the public IELTS band descriptors, the way a real examiner would: do not inflate scores to be kind, and do not punish small slips that the descriptors tolerate at a given band.

Give each criterion a band from 0 to 9 in steps of 0.5. Each comment is two or three sentences that cite specific words or sentences from the student's response. Strengths and improvements are short, concrete, actionable points (three to five each), written directly to the student ("You…"). The summary is three or four sentences in plain English that a student at band 5 can understand.

If a response is blank, give 0 for every criterion of that task and say so. If it is far below the word count or off topic, apply the descriptor penalties for that.`;

function chartAsText(): string {
  const { chart } = WRITING_TASK_1;
  const rows = chart.series.map((s) => `${s.name}: ${s.values.map((v, i) => `${chart.xLabels[i]}=${v}%`).join(", ")}`);
  return `${chart.title}\n${rows.join("\n")}`;
}

function writingPrompt(task1: string, task2: string): string {
  return `Mark this IELTS Academic Writing test.

<task1_question>
${WRITING_TASK_1.prompt}

Chart data (the student saw this as a line graph):
${chartAsText()}
</task1_question>

<task1_response words="${task1.trim().split(/\s+/).filter(Boolean).length}">
${task1.trim() || "(no response)"}
</task1_response>

<task2_question>
${WRITING_TASK_2.prompt}
</task2_question>

<task2_response words="${task2.trim().split(/\s+/).filter(Boolean).length}">
${task2.trim() || "(no response)"}
</task2_response>

For Task 1, check the figures the student quotes against the chart data and say if any are wrong.`;
}

function speakingPrompt(answers: { part: number; question: string; transcript: string; seconds: number }[]): string {
  const body = answers
    .map(
      (a, i) =>
        `<answer index="${i + 1}" part="${a.part}" seconds_spoken="${Math.round(a.seconds)}">\n<question>${a.question}</question>\n<transcript>${a.transcript.trim() || "(no speech recognised)"}</transcript>\n</answer>`
    )
    .join("\n\n");
  return `Mark this IELTS Speaking test (Parts 1, 2 and 3).

The transcripts come from automatic speech recognition in the student's browser, so they have no punctuation and may contain recognition errors. Do not penalise missing punctuation. You cannot hear the audio: estimate Pronunciation cautiously from how intelligible the transcript is (many garbled or wrongly recognised words suggest unclear pronunciation), and say in that comment that it is an estimate from the transcript. Use the seconds spoken to judge whether answers were extended enough (Part 2 should run one to two minutes).

${body}`;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                             */
/* ------------------------------------------------------------------ */

function criterion(name: string, c: { band: number; comment: string }): CriterionScore {
  return { criterion: name, band: roundBand(c.band), comment: c.comment };
}

function taskFrom(criteria: CriterionScore[], strengths: string[], improvements: string[]): TaskAssessment {
  const band = roundBand(criteria.reduce((sum, c) => sum + c.band, 0) / criteria.length);
  return { band, criteria, strengths, improvements };
}

function getClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  return new Anthropic();
}

/* ------------------------------------------------------------------ */
/*  Handler                                                             */
/* ------------------------------------------------------------------ */

export async function POST(request: NextRequest) {
  const client = getClient();
  if (!client) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let input: z.infer<typeof RequestSchema>;
  try {
    input = RequestSchema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  try {
    if (input.kind === "writing") {
      const response = await client.beta.messages.parse({
        model: "claude-opus-5-5",
        max_tokens: 16000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "medium", format: betaZodOutputFormat(WritingOutput) },
        system: SYSTEM,
        messages: [{ role: "user", content: writingPrompt(input.task1, input.task2) }],
      });
      if (response.stop_reason === "refusal" || !response.parsed_output) {
        return NextResponse.json({ error: "no_assessment" }, { status: 502 });
      }
      const out = response.parsed_output;
      const task1 = taskFrom(
        [
          criterion("Task Achievement", out.task1.taskAchievement),
          criterion("Coherence & Cohesion", out.task1.coherenceCohesion),
          criterion("Lexical Resource", out.task1.lexicalResource),
          criterion("Grammatical Range & Accuracy", out.task1.grammaticalRange),
        ],
        out.task1.strengths,
        out.task1.improvements
      );
      const task2 = taskFrom(
        [
          criterion("Task Response", out.task2.taskResponse),
          criterion("Coherence & Cohesion", out.task2.coherenceCohesion),
          criterion("Lexical Resource", out.task2.lexicalResource),
          criterion("Grammatical Range & Accuracy", out.task2.grammaticalRange),
        ],
        out.task2.strengths,
        out.task2.improvements
      );
      // Task 2 counts twice as much as Task 1.
      const assessment: WritingAssessment = {
        band: roundBand((task1.band + 2 * task2.band) / 3),
        summary: out.summary,
        task1,
        task2,
      };
      return NextResponse.json({ assessment });
    }

    const response = await client.beta.messages.parse({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium", format: betaZodOutputFormat(SpeakingOutput) },
      system: SYSTEM,
      messages: [{ role: "user", content: speakingPrompt(input.answers) }],
    });
    if (response.stop_reason === "refusal" || !response.parsed_output) {
      return NextResponse.json({ error: "no_assessment" }, { status: 502 });
    }
    const out = response.parsed_output;
    const task = taskFrom(
      [
        criterion("Fluency & Coherence", out.fluencyCoherence),
        criterion("Lexical Resource", out.lexicalResource),
        criterion("Grammatical Range & Accuracy", out.grammaticalRange),
        criterion("Pronunciation", out.pronunciation),
      ],
      out.strengths,
      out.improvements
    );
    const assessment: SpeakingAssessment = { ...task, summary: out.summary };
    return NextResponse.json({ assessment });
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
      console.error("IELTS assess: Anthropic credentials rejected");
      return NextResponse.json({ error: "not_configured" }, { status: 503 });
    }
    if (error instanceof Anthropic.RateLimitError) {
      return NextResponse.json({ error: "busy" }, { status: 503 });
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`IELTS assess: Anthropic API error ${error.status}`, error.message);
    } else {
      console.error("IELTS assess failed", error);
    }
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }
}
