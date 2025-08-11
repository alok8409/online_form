import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { CategorizeQuestion } from "@/types/form";

export default function CategorizeEditor({ q, onChange }: { q: CategorizeQuestion; onChange: (q: CategorizeQuestion) => void }) {
  const addCategory = () => onChange({ ...q, categories: [...q.categories, `Category ${q.categories.length + 1}`] });
  const addOption = () =>
    onChange({ ...q, options: [...q.options, { id: `${q.id}-o${q.options.length + 1}`, text: `Option ${q.options.length + 1}` }] });

  const updateCategory = (i: number, val: string) => {
    const cats = [...q.categories];
    cats[i] = val;
    onChange({ ...q, categories: cats });
  };

  const updateOption = (i: number, val: string) => {
    const opts = [...q.options];
    opts[i] = { ...opts[i], text: val };
    onChange({ ...q, options: opts });
  };

  const removeOption = (i: number) => {
    const opts = q.options.filter((_, idx) => idx !== i);
    onChange({ ...q, options: opts });
  };

  return (
    <div className="space-y-4">
      <section>
        <h4 className="text-sm font-medium">Categories</h4>
        <div className="grid gap-2 mt-2">
          {q.categories.map((c, i) => (
            <Input key={i} value={c} onChange={(e) => updateCategory(i, e.target.value)} />
          ))}
        </div>
        <Button size="sm" className="mt-2" variant="secondary" onClick={addCategory}>
          Add Category
        </Button>
      </section>
      <Separator />
      <section>
        <h4 className="text-sm font-medium">Options</h4>
        <div className="grid gap-2 mt-2">
          {q.options.map((o, i) => (
            <div className="flex gap-2" key={o.id}>
              <Input value={o.text} onChange={(e) => updateOption(i, e.target.value)} />
              <Button variant="destructive" size="sm" onClick={() => removeOption(i)}>
                Remove
              </Button>
            </div>
          ))}
        </div>
        <Button size="sm" className="mt-2" variant="secondary" onClick={addOption}>
          Add Option
        </Button>
      </section>
    </div>
  );
}
