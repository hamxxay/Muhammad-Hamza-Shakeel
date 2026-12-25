export interface Project {
  slug: string;
  name: string;
  line: string;
  stack: string;
  overview: string;
  flow: [string, string, string];
  sections: Record<string, string>;
  url?: string;
  concept?: string;
  // Images at public/projects/<slug>-<id>.webp. Projects with screens are
  // featured on the homepage. The id 390 marks the mobile screen.
  screens?: [id: string, title: string, caption: string][];
}
export type Contribution = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};
export type Job = [
  role: string,
  company: string,
  dates: string,
  details: string,
  type?: string,
];
