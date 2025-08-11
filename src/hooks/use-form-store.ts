import { useEffect, useMemo, useState } from "react";
import { FormSchema, Question, QuestionType } from "@/types/form";

const STORAGE_KEY = "form-builder.form";

const defaultForm: FormSchema = {
  id: "demo-form",
  title: "My Learning Form",
  headerImage: undefined,
  questions: [
    {
      id: "q1",
      type: "categorize",
      title: "Sort the items",
      categories: ["Fruits", "Vegetables"],
      options: [
        { id: "o1", text: "Apple" },
        { id: "o2", text: "Banana" },
        { id: "o3", text: "Carrot" },
        { id: "o4", text: "Broccoli" },
      ],
    },
    {
      id: "q2",
      type: "cloze",
      title: "Fill in the blanks",
      sentence: "The quick brown fox jumps over the lazy dog",
      blankIndexes: [3, 8],
    },
    {
      id: "q3",
      type: "comprehension",
      title: "Read and answer",
      passage:
        "Photosynthesis is a process used by plants to convert light energy into chemical energy.",
      subQuestions: [
        { id: "sq1", type: "mcq", prompt: "Who uses photosynthesis?", options: ["Animals", "Plants", "Fungi"] },
        { id: "sq2", type: "text", prompt: "In one sentence, define photosynthesis." },
      ],
    },
  ],
};

export function useFormStore() {
  const [form, setForm] = useState<FormSchema>(defaultForm);

  // load
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setForm(JSON.parse(raw));
    } catch {}
  }, []);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form));
    } catch {}
  }, [form]);

  return { form, setForm } as const;
}

export function createEmptyQuestion(id: string, type: QuestionType): Question {
  if (type === "categorize")
    return {
      id,
      type,
      title: "New Categorize Question",
      categories: ["Category A", "Category B"],
      options: [
        { id: `${id}-o1`, text: "Option 1" },
        { id: `${id}-o2`, text: "Option 2" },
      ],
    } as any;
  if (type === "cloze")
    return {
      id,
      type,
      title: "New Cloze Question",
      sentence: "Type your sentence and click words to make blanks",
      blankIndexes: [],
    } as any;
  return {
    id,
    type: "comprehension",
    title: "New Comprehension Question",
    passage: "Paste a passage here...",
    subQuestions: [
      { id: `${id}-sq1`, type: "text", prompt: "Your question here" },
    ],
  } as any;
}
