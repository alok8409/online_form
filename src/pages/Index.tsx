import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const Index = () => {
  useEffect(() => {
    document.title = "CleverForm Studio - Form Builder";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Design, preview, and share learning forms with categorize, cloze, and comprehension questions.");
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-background">
      <section className="max-w-3xl text-center p-8 rounded-2xl border bg-card">
        <h1 className="text-4xl font-bold tracking-tight">CleverForm Studio</h1>
        <p className="mt-3 text-lg text-muted-foreground">Build interactive forms with drag-and-drop. Categorize, Cloze, and Comprehension in one simple editor.</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button asChild>
            <a href="/editor">Open Editor</a>
          </Button>
          <Button variant="secondary" asChild>
            <a href="/preview">Preview Form</a>
          </Button>
        </div>
      </section>
    </main>
  );
};

export default Index;
