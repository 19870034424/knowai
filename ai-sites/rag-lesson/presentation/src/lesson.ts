import { createContext, useContext } from "react";

export const choices = ["3 天", "5 天", "信息不够"] as const;
export type Vote = typeof choices[number] | null;
export interface LessonState {
  vote: Vote;
  choose: (value: Vote) => void;
  next: () => void;
  prev: () => void;
  restart: () => void;
  isLast: boolean;
  auto: boolean;
}

export const Lesson = createContext<LessonState | null>(null);
export function useLesson() {
  const ctx = useContext(Lesson);
  if (!ctx) throw new Error("Missing lesson context");
  return ctx;
}
