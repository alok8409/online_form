import { useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ClozeQuestion } from "@/types/form";

export default function ClozeEditor({ q, onChange }: { q: ClozeQuestion; onChange: (q: ClozeQuestion) => void }) {
  const words = useMemo(() => q.sentence.split(/\s+/), [q.sentence]);
  const isBlank = (i: number) => q.blankIndexes.includes(i);

  const toggleBlank = (i: number) => {
    const set = new Set(q.blankIndexes);
    if (set.has(i)) set.delete(i);
    else set.add(i);
    onChange({ ...q, blankIndexes: Array.from(set).sort((a, b) => a - b) });
  };

  return (
    <div className="space-y-3">
      <Input value={q.sentence} onChange={(e) => onChange({ ...q, sentence: e.target.value })} />
      <div className="flex flex-wrap gap-2">
        {words.map((w, i) => (
          <button
            type="button"
            key={i}
            onClick={() => toggleBlank(i)}
            className={`px-2 py-1 rounded border ${isBlank(i) ? "bg-secondary" : "bg-transparent"}`}
            title={isBlank(i) ? "Unset blank" : "Make blank"}
          >
            {w}
          </button>
        ))}
      </div>
      <div className="text-xs text-muted-foreground">Click words to toggle blanks.</div>
    </div>
  );
}
