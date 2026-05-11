import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Sparkles className="size-4" />
        </div>
        <div>
          <h1 className="text-sm font-semibold leading-none">AI Builder</h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Prompt to React UI with live editing
          </p>
        </div>
      </div>
    </header>
  );
}
