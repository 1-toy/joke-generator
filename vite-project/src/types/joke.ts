export interface Joke {
  error: boolean;
  category: string;
  type: "single" | "twopart";
  joke?: string;
  setup?: string;
  delivery?: string;
  id: number;
}