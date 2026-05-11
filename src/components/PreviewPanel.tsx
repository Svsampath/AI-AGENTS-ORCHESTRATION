"use client";

import { Download } from "lucide-react";
import JSZip from "jszip";
import {
  SandpackCodeEditor,
  SandpackConsole,
  SandpackLayout,
  SandpackPreview,
  SandpackProvider,
  useSandpack,
  type SandpackFiles,
} from "@codesandbox/sandpack-react";
import { Button } from "@/components/ui/button";
import FileExplorer from "@/components/FileExplorer";
import { useBuilderStore } from "@/store/useBuilderStore";

function fileToCode(file: SandpackFiles[string]) {
  return typeof file === "string" ? file : file.code;
}

function WorkspaceActions() {
  const { sandpack } = useSandpack();

  const handleDownload = async () => {
    const zip = new JSZip();

    Object.entries(sandpack.files).forEach(([path, file]) => {
      zip.file(path.replace(/^\//, ""), fileToCode(file));
    });

    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "ai-builder-app.zip";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex h-11 shrink-0 items-center justify-between border-b bg-white px-3">
      <div className="text-xs font-medium text-muted-foreground">
        Live workspace
      </div>
      <Button size="sm" variant="outline" onClick={handleDownload}>
        <Download className="size-4" />
        Download ZIP
      </Button>
    </div>
  );
}

export default function PreviewPanel() {
  const { files } = useBuilderStore();
  const visibleFiles = Object.keys(files);

  return (
    <section className="min-h-0 bg-white">
      <SandpackProvider
        key={visibleFiles.join("|")}
        template="react-ts"
        files={files}
        theme="light"
        options={{
          activeFile: visibleFiles[0] || "/App.tsx",
          visibleFiles,
          externalResources: ["https://cdn.tailwindcss.com"],
        }}
      >
        <div className="flex h-full min-h-0 flex-col">
          <WorkspaceActions />
          <SandpackLayout className="min-h-0 flex-1">
            <FileExplorer />
            <SandpackCodeEditor
              showTabs
              showLineNumbers
              showInlineErrors
              wrapContent
              style={{ height: "100%" }}
            />
            <div className="flex min-w-0 flex-1 flex-col border-l">
              <SandpackPreview
                showNavigator
                showRefreshButton
                style={{ height: "70%" }}
              />
              <SandpackConsole
                showHeader
                resetOnPreviewRestart
                style={{ height: "30%" }}
              />
            </div>
          </SandpackLayout>
        </div>
      </SandpackProvider>
    </section>
  );
}
