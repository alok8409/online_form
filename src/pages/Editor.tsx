import { useEffect, useMemo, useState } from "react";
import { DndContext, DragEndEvent, MouseSensor, TouchSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, arrayMove, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import BuilderSidebar from "@/components/form-builder/BuilderSidebar";
import { CanvasDroppable } from "@/components/form-builder/EditorCanvas";
import HeaderImageUploader from "@/components/form-builder/HeaderImageUploader";
import { SortableQuestionCard } from "@/components/form-builder/SortableQuestionCard";
import { useFormStore, createEmptyQuestion } from "@/hooks/use-form-store";
import { Question, QuestionType } from "@/types/form";
import { saveForm } from "@/lib/api";
import { toast } from "@/hooks/use-toast";

export default function Editor() {
  useEffect(() => {
    document.title = "Form Builder Editor";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Build and edit interactive forms with categorize, cloze, and comprehension questions.");
  }, []);

  const { form, setForm } = useFormStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const sensors = useSensors(useSensor(MouseSensor, { activationConstraint: { distance: 5 } }), useSensor(TouchSensor));

  const addQuestion = (type: QuestionType) => {
    const id = `${type}-${Date.now()}`;
    const q = createEmptyQuestion(id, type);
    setForm({ ...form, questions: [...form.questions, q] });
    setSelectedId(id);
  };

  const updateQ = (id: string, next: Question) => setForm({ ...form, questions: form.questions.map((q) => (q.id === id ? next : q)) });
  const deleteQ = (id: string) => setForm({ ...form, questions: form.questions.filter((q) => q.id !== id) });

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over) return;

    // From palette to canvas
    if (active?.data?.current?.from === "palette" && over.id === "canvas") {
      addQuestion(active.data.current.type as QuestionType);
      return;
    }

    // Reorder inside list
    const oldIndex = form.questions.findIndex((q) => q.id === active.id);
    const newIndex = form.questions.findIndex((q) => q.id === over.id);
    if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
      setForm({ ...form, questions: arrayMove(form.questions, oldIndex, newIndex) });
    }
  };

  const ids = useMemo(() => form.questions.map((q) => q.id), [form.questions]);

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
      <header className="py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Form Editor</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
              <a href="/preview">Preview</a>
            </Button>
            <Button
              onClick={async () => {
                const res = await saveForm(form);
                if (res.ok) toast({ title: "Form saved", description: "Your form has been saved successfully." });
              }}
            >
              Save Form
            </Button>
          </div>
        </div>
      </header>
      <main className="grid gap-6 md:grid-cols-[18rem_1fr]">
        <BuilderSidebar onAdd={addQuestion} />
        <section className="space-y-4">
          <div className="rounded-lg border bg-card p-4">
            <label className="text-sm text-muted-foreground">Form title</label>
            <Input className="mt-1" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <div className="mt-4">
              <HeaderImageUploader value={form.headerImage} onChange={(img) => setForm({ ...form, headerImage: img })} />
            </div>
          </div>
          <CanvasDroppable>
            {form.questions.length === 0 ? (
              <div className="text-center text-muted-foreground py-10">Drag components here or click Add from the sidebar.</div>
            ) : (
              <SortableContext items={ids} strategy={verticalListSortingStrategy}>
                <div className="grid gap-4">
                  {form.questions.map((q) => (
                    <SortableQuestionCard
                      key={q.id}
                      q={q}
                      selected={selectedId === q.id}
                      onSelect={() => setSelectedId(q.id)}
                      onChange={(nq) => updateQ(q.id, nq)}
                      onDelete={() => deleteQ(q.id)}
                    />
                  ))}
                </div>
              </SortableContext>
            )}
          </CanvasDroppable>
        </section>
      </main>
    </DndContext>
  );
}
