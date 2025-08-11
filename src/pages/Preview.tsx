import { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFormStore } from "@/hooks/use-form-store";
import QuestionRenderer from "@/components/form-builder/QuestionRenderer";
import { submitResponses } from "@/lib/api";
import { toast } from "@/hooks/use-toast";

export default function Preview() {
  useEffect(() => {
    document.title = "Form Preview";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Preview and fill your interactive form before sharing.");
  }, []);

  const { form } = useFormStore();
  const methods = useForm({ mode: "onSubmit" });

  const onSubmit = methods.handleSubmit(async (values) => {
    const res = await submitResponses(form.id, values);
    if (res.ok) toast({ title: "Submitted", description: "Responses sent to the server." });
  });

  return (
    <div className="space-y-6">
      <header className="py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{form.title || "Untitled Form"}</h1>
        <Button variant="outline" asChild>
          <a href="/editor">Back to Editor</a>
        </Button>
      </header>

      {form.headerImage && (
        <img src={form.headerImage} alt="Form header image" className="w-full max-h-64 object-cover rounded-md border" />
      )}

      <FormProvider {...methods}>
        <form onSubmit={onSubmit} className="grid gap-4">
          {form.questions.map((q, idx) => (
            <Card key={q.id} className="overflow-hidden">
              <CardHeader>
                <CardTitle className="text-base">{idx + 1}. {q.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {q.image && (
                  <img src={q.image} alt={`${q.title} image`} className="w-full max-h-56 object-cover rounded border" />
                )}
                <QuestionRenderer q={q} control={methods.control} register={methods.register} />
              </CardContent>
            </Card>
          ))}

          <div className="py-4">
            <Button type="submit">Submit</Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
