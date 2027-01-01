"use client";

import { useState } from "react";
import { sampleAd, sampleAnalysis } from "@/lib/sample";
import { MAX_AD_LENGTH, type Analysis } from "@/lib/schema";
import { AnalysisResult } from "./analysis-result";

export function Analyzer() {
  const [ad, setAd] = useState("");
  const [result, setResult] = useState<Analysis | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setResult(null);
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ad }),
      });
      const data = await response.json();
      if (!response.ok) setError(data.error);
      else setResult(data);
    } catch {
      setError("ارتباط با سرور برقرار نشد. دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  }

  function showSample() {
    setAd(sampleAd);
    setError("");
    setResult(sampleAnalysis);
  }

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="card space-y-3">
        <label htmlFor="ad" className="block font-bold">متن آگهی</label>
        <textarea
          id="ad"
          className="field min-h-44"
          maxLength={MAX_AD_LENGTH}
          placeholder="متن آگهی پروژه را اینجا بچسبانید…"
          value={ad}
          onChange={(e) => { setAd(e.target.value); setResult(null); setError(""); }}
        />
        <div className="flex flex-wrap items-center gap-3">
          <button className="btn" disabled={loading}>{loading ? "در حال تحلیل…" : "تحلیل کن"}</button>
          <button type="button" className="btn-ghost" onClick={showSample} disabled={loading}>تحلیل نمونه</button>
          <span className="ms-auto text-sm text-neutral-500">
            {ad.length.toLocaleString("fa-IR")} از {MAX_AD_LENGTH.toLocaleString("fa-IR")}
          </span>
        </div>
        {error && <p role="alert" className="text-red-600 dark:text-red-400">{error}</p>}
      </form>
      {result && <AnalysisResult analysis={result} />}
    </div>
  );
}
