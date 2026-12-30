"use client";
import { useState } from "react";

export default function Home() {
  const [brief, setBrief] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function analyze() {
    setLoading(true); setError(""); setData(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief }),
      });
      const json = await res.json();
      if (res.ok) setData(json); else setError(json.error);
    } catch {
      setError("Request failed. Check your connection and try again.");
    }
    setLoading(false);
  }

  const section = (title, items) => (
    <section>
      <h2>{title}</h2>
      {items.length ? <ul>{items.map((t, i) => <li key={i}>{t}</li>)}</ul> : <p>None found.</p>}
    </section>
  );

  return (
    <main>
      <h1>Project Brief Analyzer</h1>
      <p>Paste your project brief. Do not include passwords or private data.</p>
      <textarea rows={10} maxLength={10000} aria-label="Project brief" value={brief}
        onChange={(e) => setBrief(e.target.value)} />
      <button onClick={analyze} disabled={loading || brief.trim().length < 20}>
        {loading ? "Analyzing..." : "Analyze brief"}
      </button>
      {error && <p role="alert">{error}</p>}
      {data && (
        <>
          {section("Requirements", data.requirements)}
          {section("Risks", data.risks)}
          {section("Clarifying questions", data.questions)}
          {section("Suggested service areas", data.services.map((s) => `${s.name}: ${s.reason}`))}
        </>
      )}
    </main>
  );
}
