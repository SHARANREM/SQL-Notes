export interface TableColumn {
  name: string;
  type: string;
  isKey?: boolean;
  nullable?: boolean;
  description?: string;
}

export interface StudentRecord {
  roll_no: number;
  name: string;
  age: number;
  gender: string;
  department: string | null;
  city: string;
  marks: number | null;
  dob: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  type?: 'multiple-choice' | 'sql-code';
  starterSql?: string;
}

export interface CodeExample {
  title: string;
  description?: string;
  query: string;
  explanation?: string[];
  expectedColumns?: string[];
  expectedRows?: (string | number | null)[][];
  note?: string;
}

export interface TopicSection {
  id: string;
  title: string;
  content: string; // HTML-friendly or rich paragraph
  calloutType?: 'info' | 'warning' | 'tip' | 'note';
  calloutText?: string;
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  codeExamples?: CodeExample[];
  bulletPoints?: string[];
}

export interface Topic {
  id: string;
  chapterId: string;
  chapterNumber: number;
  topicNumber: string;
  title: string;
  subtitle?: string;
  description: string;
  sections: TopicSection[];
  tryItQuery?: string;
  quizzes?: QuizQuestion[];
  keyTakeaways?: string[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  description: string;
  topics: Topic[];
}
