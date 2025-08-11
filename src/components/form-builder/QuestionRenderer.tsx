import { Control, Controller, UseFormRegister } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Question, CategorizeQuestion, ClozeQuestion, ComprehensionQuestion } from "@/types/form";

export default function QuestionRenderer({ q, control, register }: { q: Question; control: Control<any>; register: UseFormRegister<any> }) {
  if (q.type === "categorize") {
    const cq = q as CategorizeQuestion;
    return (
      <div className="space-y-2">
        {cq.options.map((o) => (
          <div className="flex items-center gap-3" key={o.id}>
            <div className="flex-1">{o.text}</div>
            <Controller
              control={control}
              name={`categorize.${q.id}.${o.id}`}
              render={({ field }) => (
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Pick" />
                  </SelectTrigger>
                  <SelectContent>
                    {cq.categories.map((c, i) => (
                      <SelectItem key={i} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        ))}
      </div>
    );
  }

  if (q.type === "cloze") {
    const cl = q as ClozeQuestion;
    const words = cl.sentence.split(/\s+/);
    let blankCounter = 0;
    return (
      <p className="leading-7">
        {words.map((w, i) => {
          const isBlank = cl.blankIndexes.includes(i);
          if (isBlank) {
            const name = `cloze.${q.id}.${blankCounter++}`;
            return (
              <input
                key={`${i}-blank`}
                {...register(name)}
                className="inline-block mx-1 w-28 border rounded px-2 py-1 bg-background"
                aria-label={`Blank ${blankCounter}`}
              />
            );
          }
          return (
            <span key={i} className="mx-1">
              {w}
            </span>
          );
        })}
      </p>
    );
  }

  const comp = q as ComprehensionQuestion;
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground whitespace-pre-line">{comp.passage}</p>
      {comp.subQuestions.map((sq, i) => (
        <div key={sq.id} className="space-y-1">
          <Label className="font-medium">{sq.prompt}</Label>
          {sq.type === "text" ? (
            <Input {...register(`comp.${q.id}.${sq.id}`)} />
          ) : (
            <Controller
              control={control}
              name={`comp.${q.id}.${sq.id}`}
              render={({ field }) => (
                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="grid gap-2">
                  {(sq.options || []).map((opt, oi) => (
                    <div key={oi} className="flex items-center gap-2">
                      <RadioGroupItem id={`${sq.id}-${oi}`} value={opt} />
                      <Label htmlFor={`${sq.id}-${oi}`}>{opt}</Label>
                    </div>
                  ))}
                </RadioGroup>
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
