import Header from "@/components/Header";
import PromptPanel from "@/components/PromptPanel";
import PreviewPanel from "@/components/PreviewPanel";

export default function Home() {
  return (
    <main className="flex h-screen min-h-0 flex-col bg-background">
      <Header />
      <div className="grid min-h-0 flex-1 grid-cols-1 border-t lg:grid-cols-[360px_minmax(0,1fr)]">
        <PromptPanel />
        <PreviewPanel />
      </div>
    </main>
  );
}
