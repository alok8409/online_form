export type QuestionType = "categorize" | "cloze" | "comprehension";

export interface BaseQuestion {
  id: string;
  type: QuestionType;
  title: string;
  image?: string; // data URL
}

export interface CategorizeOption {
  id: string;
  text: string;
}

export interface CategorizeQuestion extends BaseQuestion {
  type: "categorize";
  categories: string[]; // category labels
  options: CategorizeOption[]; // options to be sorted into categories
}

export interface ClozeQuestion extends BaseQuestion {
  type: "cloze";
  sentence: string; // full sentence
  blankIndexes: number[]; // word indexes that are blanks
}

export type SubQuestionType = "mcq" | "text";

export interface ComprehensionSubQuestion {
  id: string;
  type: SubQuestionType;
  prompt: string;
  options?: string[]; // for MCQ
}

export interface ComprehensionQuestion extends BaseQuestion {
  type: "comprehension";
  passage: string;
  subQuestions: ComprehensionSubQuestion[];
}

export type Question = CategorizeQuestion | ClozeQuestion | ComprehensionQuestion;

export interface FormSchema {
  id: string;
  title: string;
  headerImage?: string; // data URL
  questions: Question[];
}
