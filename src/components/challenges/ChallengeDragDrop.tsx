"use client";

import { useEffect, useMemo, useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import type { DragDropChallenge } from "@/types";
import PixelButton from "../PixelButton";
import Sparkle from "../Sparkle";

interface Props {
  challenge: DragDropChallenge;
  onSolved: () => void;
  alreadyDone?: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // ensure not already-sorted
  if (a.every((x, i) => x === arr[i]) && a.length > 1) {
    [a[0], a[1]] = [a[1], a[0]];
  }
  return a;
}

interface RowProps {
  id: string;
  text: string;
}

function Row({ id, text }: RowProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id });
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.85 : 1,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="pixel-border bg-[#1A1A1A] text-[#5DBB46] px-3 py-3 flex items-center gap-3 touch-none select-none"
    >
      <span className="font-display text-[10px] text-[#F8C300]">⋮⋮</span>
      <pre className="font-body text-base sm:text-lg whitespace-pre-wrap break-words flex-1">
        <code>{text}</code>
      </pre>
    </div>
  );
}

export default function ChallengeDragDrop({
  challenge,
  onSolved,
  alreadyDone,
}: Props) {
  const [order, setOrder] = useState<string[]>([]);
  const [tried, setTried] = useState(false);
  const [shake, setShake] = useState(0);
  const [burst, setBurst] = useState(0);

  // Initial shuffle on mount only
  useEffect(() => {
    setOrder(shuffle(challenge.correctOrder));
  }, [challenge]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 100, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setOrder((prev) => {
      const oldIndex = prev.indexOf(String(active.id));
      const newIndex = prev.indexOf(String(over.id));
      return arrayMove(prev, oldIndex, newIndex);
    });
  };

  const isCorrect = useMemo(
    () =>
      order.length === challenge.correctOrder.length &&
      order.every((line, i) => line === challenge.correctOrder[i]),
    [order, challenge.correctOrder],
  );

  function check() {
    setTried(true);
    if (isCorrect) {
      setBurst((b) => b + 1);
      onSolved();
    } else {
      setShake((s) => s + 1);
    }
  }

  return (
    <div className="relative">
      <p className="font-body text-lg sm:text-xl text-white mb-3 whitespace-pre-line drop-shadow-[2px_2px_0_#000]">
        {challenge.prompt}
      </p>
      {challenge.hint && (
        <p className="font-body text-base text-[#F8C300] mb-4 italic drop-shadow-[2px_2px_0_#000]">
          💡 {challenge.hint}
        </p>
      )}

      <motion.div
        key={shake}
        animate={shake > 0 ? { x: [0, -10, 10, -8, 8, 0] } : undefined}
        transition={{ duration: 0.4 }}
      >
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={onDragEnd}
        >
          <SortableContext items={order} strategy={verticalListSortingStrategy}>
            <div className="space-y-2">
              {order.map((line) => (
                <Row key={line} id={line} text={line} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </motion.div>

      <div className="mt-6 flex items-center gap-3">
        <PixelButton variant="gold" size="md" onClick={check}>
          Comprobar orden
        </PixelButton>
        {tried && !isCorrect && (
          <span className="font-body text-white text-base">❌ aún no</span>
        )}
      </div>

      <Sparkle trigger={burst} />

      {isCorrect && tried && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 pixel-border p-4 font-body text-base sm:text-lg bg-[#5DBB46] text-white"
        >
          ✅ {challenge.explanation}
        </motion.div>
      )}

      {alreadyDone && (
        <p className="mt-4 font-display text-[9px] text-[#F8C300] drop-shadow-[2px_2px_0_#000]">
          ★ Ya completaste este desafío
        </p>
      )}
    </div>
  );
}
