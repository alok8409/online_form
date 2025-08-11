import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { ComprehensionQuestion, ComprehensionSubQuestion } from "@/types/form";

export default function ComprehensionEditor({ q, onChange }: { q: ComprehensionQuestion; onChange: (q: ComprehensionQuestion) => void }) {
  const updateSQ = (i: number, sq: Partial<ComprehensionSubQuestion>) => {
    const arr = [...q.subQuestions];
    arr[i] = { ...arr[i], ...sq } as any;
    onChange({ ...q, subQuestions: arr });
  };

  const addSQ = (type: "mcq" | "text") => {
    const idx = q.subQuestions.length + 1;
    onChange({
      ...q,
      subQuestions: [
        ...q.subQuestions,
        { id: `${q.id}-sq${idx}`, type, prompt: "New question", options: type === "mcq" ? ["Option A", "Option B"] : undefined },
      ],
    });
  };

  const removeSQ = (i: number) => onChange({ ...q, subQuestions: q.subQuestions.filter((_, idx) => idx !== i) });

  return (
    <div className="space-y-4">
      <section>
        <Label>Passage</Label>
        <Textarea value={q.passage} onChange={(e) => onChange({ ...q, passage: e.target.value })} rows={5} />
      </section>
      <Separator />
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-medium">Questions</h4>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={() => addSQ("text")}>Add Text</Button>
            <Button size="sm" variant="secondary" onClick={() => addSQ("mcq")}>Add MCQ</Button>
          </div>
        </div>
        <div className="grid gap-4">
          {q.subQuestions.map((sq, i) => (
            <div key={sq.id} className="rounded-md border p-3 bg-muted/30">
              <div className="flex gap-2">
                <select
                  className="border rounded px-2 py-1 bg-background"
                  value={sq.type}
                  onChange={(e) => updateSQ(i, { type: e.target.value as any })}
                >
                  <option value="text">Text</option>
                  <option value="mcq">MCQ</option>
                </select>
                <Input value={sq.prompt} onChange={(e) => updateSQ(i, { prompt: e.target.value })} className="flex-1" />
                <Button variant="destructive" size="sm" onClick={() => removeSQ(i)}>Remove</Button>
              </div>
              {sq.type === "mcq" && (
                <div className="mt-2 grid gap-2">
                  {(sq.options || []).map((opt, oi) => (
                    <Input
                      key={oi}
                      value={opt}
                      onChange={(e) => {
                        const options = [...(sq.options || [])];
                        options[oi] = e.target.value;
                        updateSQ(i, { options });
                      }}
                    />)
                  )}
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => updateSQ(i, { options: [...(sq.options || []), `Option ${(sq.options?.length || 0) + 1}`] })}
                  >
                    Add Option
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
