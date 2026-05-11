"use client";

import { useState } from "react";
import { Loader2, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useBuilderStore } from "@/store/useBuilderStore";

export default function PromptPanel() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { prompt, setPrompt, setFiles } = useBuilderStore();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Enter a prompt first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = (await res.json()) as {
        files?: Record<string, string>;
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error || "Generation failed");
      }

      setFiles(data.files || {});
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className="flex min-h-0 flex-col border-r bg-card">
      <div className="border-b p-4">
        <h2 className="text-sm font-semibold">Prompt</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Describe the UI you want to generate.
        </p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-4 p-4">
        <Textarea
          placeholder="Build a modern fintech dashboard with sidebar and analytics cards"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="min-h-52 resize-none"
        />

        <Button onClick={handleGenerate} disabled={loading}>
          {loading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <WandSparkles className="size-4" />
          )}
          {loading ? "Generating..." : "Generate App"}
        </Button>

        {error ? (
          <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </div>
    </aside>
  );
}
