"use client";

import { useState, type Dispatch, type KeyboardEvent } from "react";
import { useTheme } from "@/components/editor/ThemeProvider";
import type { ThemeAction } from "@/lib/theme/reducer";
import { Button } from "@/components/ui/button";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { ChevronDown, ChevronUp, GripVertical } from "lucide-react";
import { cn } from "cn";
import type { MovableSectionId } from "@/lib/theme/types";

const SECTION_LABELS: Record<MovableSectionId, string> = {
  hero: "Hero Section",
  featured: "Featured Products",
};

function SortableRow({
  id,
  enabled,
  isFirst,
  isLast,
  index,
  total,
  lifted,
  onMove,
  onToggleLift,
}: {
  id: MovableSectionId;
  enabled: boolean;
  isFirst: boolean;
  isLast: boolean;
  index: number;
  total: number;
  lifted: boolean;
  onMove: (direction: 1 | -1) => void;
  onToggleLift: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });
  const label = SECTION_LABELS[id];

  // Keyboard reorder on the grip (Lift / arrows / drop pattern).
  // dnd-kit's KeyboardSensor does not bind to handle-only
  // activators, so arrows commit moves directly while lifted;
  // up/down buttons remain the plain guaranteed path.
  function handleGripKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      onToggleLift();
    } else if (lifted && event.key === "ArrowDown") {
      event.preventDefault();
      onMove(1);
    } else if (lifted && event.key === "ArrowUp") {
      event.preventDefault();
      onMove(-1);
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Translate.toString(transform),
        transition,
      }}
      className={cn(
        "flex items-center gap-1.5 rounded-control border border-border bg-surface px-2 py-1.5",
        isDragging && "z-10 bg-surface-subtle shadow-panel",
        lifted && "ring-2 ring-accent ring-inset",
      )}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-describedby="section-order-status"
        aria-pressed={lifted}
        aria-label={`Drag to reorder ${label}`}
        onKeyDown={handleGripKeyDown}
        className="flex size-10 shrink-0 cursor-grab touch-none items-center justify-center rounded-control text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none active:cursor-grabbing"
      >
        <GripVertical aria-hidden="true" className="size-4" />
      </button>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-medium text-ink">
          {label}
        </span>
        <span className="block text-xs text-ink-muted">
          {enabled ? "Visible in preview" : "Hidden in preview"}
          {` · ${index + 1} of ${total}`}
        </span>
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-10"
        aria-label={`Move ${label} up`}
        disabled={isFirst}
        onClick={() => onMove(-1)}
      >
        <ChevronUp data-icon="inline-start" aria-hidden="true" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-10"
        aria-label={`Move ${label} down`}
        disabled={isLast}
        onClick={() => onMove(1)}
      >
        <ChevronDown data-icon="inline-start" aria-hidden="true" />
      </Button>
    </div>
  );
}

type DispatchTheme = Dispatch<ThemeAction>;

/** Stamp reorder actions at event time (module-level: not render). */
function commitReorder(dispatch: DispatchTheme, order: MovableSectionId[]) {
  dispatch({ type: "section/reorder", order, at: Date.now() });
}

/**
 * Movable-section order (ADR-010): hero/featured only — header,
 * announcement and footer are fixed frame. Drag with mouse/touch
 * (dnd-kit PointerSensor), reorder from the grip with Space +
 * arrow keys, or use the up/down buttons (WCAG 2.5.7).
 */
export function SectionOrderList() {
  const { config, dispatchTheme } = useTheme();
  const order = config.sectionOrder;
  const [liftedId, setLiftedId] = useState<MovableSectionId | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
  );

  function commit(next: MovableSectionId[]) {
    commitReorder(dispatchTheme, next);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = order.indexOf(active.id as MovableSectionId);
    const newIndex = order.indexOf(over.id as MovableSectionId);
    if (oldIndex < 0 || newIndex < 0) return;
    commit(arrayMove(order, oldIndex, newIndex));
  }

  function move(id: MovableSectionId, direction: 1 | -1) {
    const index = order.indexOf(id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= order.length) return;
    commit(arrayMove(order, index, target));
  }

  const enabled = (id: MovableSectionId) =>
    id === "hero" ? config.hero.enabled : config.featured.enabled;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={order} strategy={verticalListSortingStrategy}>
        <div
          className="flex flex-col gap-2"
          role="group"
          aria-label="Storefront section order"
        >
          {order.map((id, index) => (
            <SortableRow
              key={id}
              id={id}
              enabled={enabled(id)}
              isFirst={index === 0}
              isLast={index === order.length - 1}
              index={index}
              total={order.length}
              lifted={liftedId === id}
              onMove={(direction) => move(id, direction)}
              onToggleLift={() =>
                setLiftedId((prev) => (prev === id ? null : id))
              }
            />
          ))}
        </div>
      </SortableContext>
      <p id="section-order-status" role="status" className="sr-only">
        {liftedId
          ? `${SECTION_LABELS[liftedId]} lifted. Use the arrow keys to move it, Space to drop.`
          : ""}
      </p>
    </DndContext>
  );
}
