import { useDraggable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QuestionType } from "@/types/form";

const items: { type: QuestionType; title: string; desc: string }[] = [
  { type: "categorize", title: "Categorize", desc: "Create categories and options" },
  { type: "cloze", title: "Cloze", desc: "Make word blanks in a sentence" },
  { type: "comprehension", title: "Comprehension", desc: "Passage with MCQ/Text" },
];

function DraggablePaletteItem({ type, onAdd }: { type: QuestionType; onAdd: () => void }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { from: "palette", type },
  });

  const meta = items.find((i) => i.type === type)!;

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={cn(
        "rounded-lg border p-3 bg-card hover:bg-accent transition-colors", 
        isDragging && "opacity-50"
      )}
    >
      <div className="flex items-center justify-between">
        <div className="font-medium">{meta.title}</div>
        <Badge variant="outline">Drag</Badge>
      </div>
      <p className="text-sm text-muted-foreground mt-1">{meta.desc}</p>
      <div className="mt-3">
        <Button size="sm" variant="secondary" onClick={onAdd}>
          Add
        </Button>
      </div>
    </div>
  );
}

export default function BuilderSidebar({ onAdd }: { onAdd: (type: QuestionType) => void }) {
  return (
    <aside className="w-full md:w-72 shrink-0 space-y-3">
      <div className="p-4 rounded-lg border bg-card">
        <h2 className="text-base font-semibold">Components</h2>
        <p className="text-sm text-muted-foreground">Drag to canvas or click Add</p>
      </div>
      <div className="grid gap-3">
        {items.map((i) => (
          <DraggablePaletteItem key={i.type} type={i.type} onAdd={() => onAdd(i.type)} />
        ))}
      </div>
    </aside>
  );
}
