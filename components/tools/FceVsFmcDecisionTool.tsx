"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";

type Recommendation = "fce" | "fmc";

interface Question {
  id: string;
  prompt: string;
  options: { label: string; value: "fce" | "fmc" }[];
}

const QUESTIONS: Question[] = [
  {
    id: "purpose",
    prompt: "What's the primary reason for the assessment?",
    options: [
      { label: "WSIB, MVA, disability, or medico-legal file", value: "fce" },
      { label: "Wellness baseline, athletic readiness, or pre/post rehab tracking", value: "fmc" },
    ],
  },
  {
    id: "report",
    prompt: "Will the report be used in a legal or insurance decision?",
    options: [
      { label: "Yes — adjudication, court, or insurer review", value: "fce" },
      { label: "No — for the patient, clinician, employer, or coach only", value: "fmc" },
    ],
  },
  {
    id: "duration",
    prompt: "How much time can the patient commit to the assessment?",
    options: [
      { label: "4–6 hours (potentially split across two days)", value: "fce" },
      { label: "Under 2 hours — same-day delivery", value: "fmc" },
    ],
  },
  {
    id: "depth",
    prompt: "How deep does the report need to go?",
    options: [
      { label: "Comprehensive: validity, effort, pain response, job-demand match", value: "fce" },
      { label: "Snapshot: strength, mobility, balance, movement quality", value: "fmc" },
    ],
  },
  {
    id: "frequency",
    prompt: "How often is the assessment likely to be repeated?",
    options: [
      { label: "Once per file, possibly with a follow-up at 12+ months", value: "fce" },
      { label: "Annually or quarterly to track progress", value: "fmc" },
    ],
  },
];

interface Props {
  source?: string;
}

export default function FceVsFmcDecisionTool({ source = "general" }: Props) {
  const [answers, setAnswers] = useState<Record<string, "fce" | "fmc">>({});

  const completed = Object.keys(answers).length === QUESTIONS.length;

  const recommendation = useMemo<Recommendation | null>(() => {
    if (!completed) return null;
    const fceVotes = Object.values(answers).filter((v) => v === "fce").length;
    return fceVotes >= 3 ? "fce" : "fmc";
  }, [answers, completed]);

  function answer(qId: string, value: "fce" | "fmc") {
    setAnswers((a) => ({ ...a, [qId]: value }));
    track({ name: "tool_used", params: { tool: "fce-vs-fmc", question: qId, answer: value, source } });
  }

  function reset() {
    setAnswers({});
  }

  return (
    <section className="bg-card border border-border rounded-2xl p-6 md:p-8">
      <div className="flex items-start gap-3 mb-5">
        <Stethoscope className="w-6 h-6 text-primary shrink-0 mt-0.5" />
        <div>
          <h3 className="font-heading font-semibold text-xl text-foreground">FCE vs FMC — which one fits?</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Five questions, ~30 seconds. Useful for case managers, lawyers, and self-referrers deciding which assessment to book.
          </p>
        </div>
      </div>

      {!recommendation && (
        <ol className="space-y-5">
          {QUESTIONS.map((q, i) => (
            <li key={q.id}>
              <p className="font-heading font-semibold text-foreground mb-2">
                <span className="text-primary mr-2">{i + 1}.</span>
                {q.prompt}
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => answer(q.id, opt.value)}
                      className={`text-left text-sm rounded-xl border px-4 py-3 transition-colors ${
                        selected
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary/40 border-border hover:border-primary/40"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
      )}

      {recommendation && (
        <div className="rounded-xl bg-secondary/40 border border-primary/20 p-6">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">
            Recommended assessment
          </p>
          {recommendation === "fce" ? (
            <>
              <h4 className="font-heading font-bold text-2xl text-foreground mb-2">
                Full FCE — Functional Capacity Evaluation
              </h4>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Your answers point at a medico-legal- or insurance-grade file. A full FCE delivers the validity, effort, and capacity data adjudicators expect, with a 5-day report turnaround (72-hour rush available).
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="cta" className="rounded-full px-6">
                  <Link href="/book?service=functional-capacity-evaluation">
                    Book a Full FCE <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full px-6">
                  <Link href="/services/functional-capacity-evaluation">FCE service details</Link>
                </Button>
              </div>
            </>
          ) : (
            <>
              <h4 className="font-heading font-bold text-2xl text-foreground mb-2">
                FMC Snapshot — Functional Movement Capacity
              </h4>
              <p className="text-muted-foreground leading-relaxed mb-5">
                A 90-minute baseline-and-tracking snapshot fits your file. Same-day delivery, ideal for wellness, athletic, and corporate contexts where you want measurable progress without medico-legal weight.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild variant="cta" className="rounded-full px-6">
                  <Link href="/book?service=functional-movement-capacity">
                    Book an FMC Snapshot <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full px-6">
                  <Link href="/services/functional-movement-capacity">FMC service details</Link>
                </Button>
              </div>
            </>
          )}
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Start over
          </button>
        </div>
      )}
    </section>
  );
}
