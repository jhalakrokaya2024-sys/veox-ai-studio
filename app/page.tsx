"use client";
import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async () => {
    if (!prompt.trim()) return;
    setLoading(true); setVideoUrl(null); setError(null);
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      if (data.detail) { setError(data.detail); setLoading(false); return; }
      for (let i = 0; i < 60; i++) {
        await new Promise((r) => setTimeout(r, 5000));
        const s = await fetch(`/api/generate?id=${data.id}`);
        const d: any = await s.json();
        if (d.status === "succeeded") { setVideoUrl(d.output); break; }
        if (d.status === "failed" || d.status === "canceled") { setError("Video failed - try again"); break; }
      }
    } catch (e) { setError("Failed - check token"); }
    setLoading(false);
  };

  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(135deg,#667eea,#764ba2)", padding: 20, fontFamily: "sans-serif", color: "white" }}>
      <div style={{ maxWidth: 700, margin: "40px auto", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", borderRadius: 20, padding: 30, textAlign: "center" }}>
        <h1 style={{ fontSize: 42, margin: 0 }}>🎬 VeoX AI Studio</h1>
        <p style={{ opacity: 0.9 }}>Turn your imagination into animation</p>
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3} style={{ width: "100%", padding: 15, borderRadius: 12, border: "none", fontSize: 16 }} placeholder="3D Pixar style animation, cute cat playing piano..." />
        <br /><br />
        <button onClick={generate} disabled={loading} style={{ padding: "14px 30px", borderRadius: 30, border: "none", background: loading ? "#999" : "#ff6b6b", color: "white", fontSize: 18, fontWeight: "bold", cursor: "pointer" }}>
          {loading ? "✨ Generating Magic..." : "✨ Generate Video"}
        </button>
        {error && <p style={{ color: "#ffcccc" }}>{error}</p>}
        {loading && <p>⏳ This takes 1-2 mins, please wait...</p>}
        {videoUrl && <video src={videoUrl} controls autoPlay loop style={{ width: "100%", marginTop: 20, borderRadius: 15 }} />}
      </div>
    </main>
  );
}