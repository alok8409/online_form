import { FormSchema } from "@/types/form";

export async function saveForm(form: FormSchema) {
  // Dummy API placeholder
  return new Promise<{ ok: true }>((resolve) => setTimeout(() => resolve({ ok: true }), 600));
}

export async function submitResponses(formId: string, payload: any) {
  // Dummy API placeholder
  console.log("Submitting responses for", formId, payload);
  return new Promise<{ ok: true }>((resolve) => setTimeout(() => resolve({ ok: true }), 700));
}
