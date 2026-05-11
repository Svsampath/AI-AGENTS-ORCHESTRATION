"use client";

import { SandpackFileExplorer } from "@codesandbox/sandpack-react";

export default function FileExplorer() {
  return (
    <div className="hidden min-h-0 w-56 shrink-0 border-r bg-slate-50 md:block">
      <div className="border-b px-3 py-2 text-xs font-medium text-muted-foreground">
        Files
      </div>
      <SandpackFileExplorer className="h-full" />
    </div>
  );
}
