import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find your ritual | Lorraine Beauté",
  description:
    "Sixty seconds. Match a Korean ritual to your skin: marks, shine, breakouts, or a split face. Then read the ingredient decoder.",
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
