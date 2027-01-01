"use client";

import { useState } from "react";
import type { Analysis } from "@/lib/schema";

export function AnalysisResult({ analysis }: { analysis: Analysis }) {
  const [proposal, setProposal] = useState(analysis.proposal);
  const [copyState, setCopyState] = useState("کپی پیشنهاد");

  async function copy() {
    try {
      await navigator.clipboard.writeText(proposal);
      setCopyState("کپی شد");
    } catch {
      setCopyState("کپی نشد؛ دستی انتخاب کنید");
    }
  }

  return (
    <section className="space-y-4" aria-label="نتیجه‌ی تحلیل">
      <p className="text-sm text-amber-700 dark:text-amber-400">این یک تحلیل نمونه با داده‌ی ثابت است.</p>
      <div className="card space-y-3">
        <h2 className="font-bold">تناسب: {analysis.fit.score.toLocaleString("fa-IR")} از ۱۰۰</h2>
        <List items={analysis.fit.reasons} />
      </div>
      <div className="card space-y-3">
        <h2 className="font-bold">خلاصه</h2>
        <p className="leading-8">{analysis.summary}</p>
        <p className="text-sm text-neutral-500">نوع پروژه: {analysis.projectType}</p>
        <ul className="flex flex-wrap gap-2">
          {analysis.skills.map((skill) => (
            <li key={skill} className="rounded-full bg-neutral-100 px-3 py-1 text-sm dark:bg-neutral-800">{skill}</li>
          ))}
        </ul>
      </div>
      <div className="card space-y-3">
        <h2 className="font-bold">پرچم‌های خطر</h2>
        <List items={analysis.risks.map((r) => `${r.title}: ${r.detail}`)} />
      </div>
      <div className="card space-y-3">
        <h2 className="font-bold">سؤال‌هایی که باید بپرسید</h2>
        <List items={analysis.questions} />
      </div>
      <div className="card space-y-3">
        <h2 className="font-bold">پیش‌نویس پیشنهاد</h2>
        <textarea
          aria-label="پیش‌نویس پیشنهاد"
          className="field min-h-48"
          value={proposal}
          onChange={(e) => { setProposal(e.target.value); setCopyState("کپی پیشنهاد"); }}
        />
        <button className="btn" onClick={copy}>{copyState}</button>
      </div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 ps-5 leading-8">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
