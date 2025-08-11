import { useMemo } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import HeaderImageUploader from "@/components/form-builder/HeaderImageUploader";
import { Question } from "@/types/form";
import CategorizeEditor from "./QuestionEditors/CategorizeEditor";
import ClozeEditor from "./QuestionEditors/ClozeEditor";
import ComprehensionEditor from "./QuestionEditors/ComprehensionEditor";

export function SortableQuestionCard({
  q,
  selected,
  onSelect,
  onChange,
  onDelete,
}: {
  q: Question;
  selected: boolean;
  onSelect: () => void;
  onChange: (q: Question) => void;
  onDelete: () => void;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition } =
    useSortable({ id: q.id, data: { from: "list", id: q.id } });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  } as React.CSSProperties;

  const editor = useMemo(() => {
    if (q.type === "categorize") return <CategorizeEditor q={q} onChange={onChange} />;
    if (q.type === "cloze") return <ClozeEditor q={q} onChange={onChange} />;
    return <ComprehensionEditor q={q} onChange={onChange} />;
  }, [q, onChange]);

  return (
    <Card ref={setNodeRef} style={style} className={selected ? "ring-2 ring-ring/60" : ""}>
      <CardHeader className="gap-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base capitalize">{q.type}</CardTitle>
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" ref={setActivatorNodeRef} {...listeners} {...attributes}>
              Drag
            </Button>
            <Button size="sm" variant="destructive" onClick={onDelete}>
              Delete
            </Button>
          </div>
        </div>
        <Input
          value={q.title}
          onChange={(e) => onChange({ ...q, title: e.target.value })}
          onFocus={onSelect}
          placeholder="Question title"
        />
        <HeaderImageUploader
          label="Question image"
          value={(q as any).image}
          onChange={(img) => onChange({ ...q, image: img })}
        />
      </CardHeader>
      <CardContent>{editor}</CardContent>
    </Card>
  );
}
