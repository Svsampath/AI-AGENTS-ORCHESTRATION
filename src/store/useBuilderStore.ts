import { create } from "zustand";
import type { GeneratedFiles } from "@/types";

const starterFiles: GeneratedFiles = {
  "/App.tsx": `export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <div className="mx-auto max-w-4xl rounded-lg border border-white/10 bg-white/10 p-8 shadow-2xl">
        <p className="text-sm font-medium text-cyan-300">AI Builder Preview</p>
        <h1 className="mt-3 text-4xl font-semibold">Describe an interface to generate it.</h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Your React TypeScript app will appear here with editable code and a live preview.
        </p>
      </div>
    </div>
  );
}
`,
};

interface BuilderState {
  prompt: string;
  files: GeneratedFiles;
  setPrompt: (prompt: string) => void;
  setFiles: (files: GeneratedFiles) => void;
  updateFile: (path: string, code: string) => void;
}

export const useBuilderStore = create<BuilderState>((set) => ({
  prompt: "",
  files: starterFiles,
  setPrompt: (prompt) => set({ prompt }),
  setFiles: (files) => set({ files: Object.keys(files).length ? files : starterFiles }),
  updateFile: (path, code) =>
    set((state) => ({
      files: {
        ...state.files,
        [path]: code,
      },
    })),
}));
