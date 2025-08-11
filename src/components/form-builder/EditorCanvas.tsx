import { ReactNode } from "react";
import { useDroppable } from "@dnd-kit/core";

export function CanvasDroppable({ children }: { children: ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id: "canvas" });
  return (
    <div
      ref={setNodeRef}
      className={`min-h-[400px] rounded-lg border bg-card p-4 transition-colors ${
        isOver ? "ring-2 ring-ring/50" : ""
      }`}
    >
      {children}
    </div>
  );
}
