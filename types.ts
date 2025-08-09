
export interface Lesson {
  id: string;
  title: string;
  declarativeContent: string;
  proceduralContent: string;
  exampleHtml: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}
