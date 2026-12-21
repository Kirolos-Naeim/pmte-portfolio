"use client";

import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import "./piling-gallery.css";

export function PhotoViewer({ index, count, arabic, title, move, close, children }: {
  index: number; count: number; arabic: boolean; title: string;
  move: (step: number) => void; close: () => void; children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  const touch = useRef<{ x: number; y: number } | null>(null);

  function handleArrow(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowRight") move(arabic ? -1 : 1);
    if (event.key === "ArrowLeft") move(arabic ? 1 : -1);
  }

  const Previous = arabic ? ArrowRight : ArrowLeft;
  const Next = arabic ? ArrowLeft : ArrowRight;

  return (
      <dialog
        className="piling-dialog"
        ref={dialog} dir={arabic ? "rtl" : "ltr"}
        aria-label={title}
        onCancel={close}
        onTouchStart={event => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchEnd={event => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const point = event.changedTouches[0];
          const dx = point.clientX - start.x;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(point.clientY - start.y)) {
            move((dx < 0 ? 1 : -1) * (arabic ? -1 : 1));
          }
        }}
      >
        <button className="piling-close" type="button" aria-label={arabic ? "إغلاق الصورة" : "Close image"} onKeyDown={handleArrow} onClick={close}>
          <X />
        </button>
            {children}
            <div className="piling-controls">
              <strong>{title}</strong>
              <bdi dir="ltr" aria-live="polite">{index + 1} / {count}</bdi>
              <button type="button" aria-label={arabic ? "الصورة السابقة" : "Previous photo"} onKeyDown={handleArrow} onClick={() => move(-1)}>
                <Previous />
              </button>
              <button type="button" aria-label={arabic ? "الصورة التالية" : "Next photo"} onKeyDown={handleArrow} onClick={() => move(1)}>
                <Next />
              </button>
            </div>

      </dialog>
  );
}
