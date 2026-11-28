"use client";

import { useCallback, useEffect, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Dialog } from "radix-ui";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type LightboxItem = {
  src: string | StaticImageData;
  alt: string;
  caption?: string;
};

type Props = {
  title: string;
  items: LightboxItem[];
  startIndex?: number;
  onClose: () => void;
};

/** Full-screen image viewer: arrow keys / buttons / thumbnails to browse, Esc to close. */
export function Lightbox({ title, items, startIndex = 0, onClose }: Props) {
  const [index, setIndex] = useState(startIndex);
  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const current = items[index];

  return (
    <Dialog.Root open onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-0 z-[70] flex flex-col p-4 md:p-8">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Dialog.Title className="truncate text-lg font-semibold text-fg">{title}</Dialog.Title>
              <Dialog.Description className="text-sm text-mute">
                {current.caption ? `${current.caption} · ` : ""}
                {index + 1} of {items.length}
                {items.length > 1 && " · use ← → to browse"}
              </Dialog.Description>
            </div>
            <Dialog.Close
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-panel text-fg hover:border-accent"
              aria-label="Close viewer"
            >
              <X size={18} />
            </Dialog.Close>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="relative h-full w-full"
              >
                <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="absolute left-0 grid h-12 w-12 place-items-center rounded-full border border-line bg-panel/90 text-fg hover:border-accent"
                >
                  <ChevronLeft />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="absolute right-0 grid h-12 w-12 place-items-center rounded-full border border-line bg-panel/90 text-fg hover:border-accent"
                >
                  <ChevronRight />
                </button>
              </>
            )}
          </div>

          {items.length > 1 && (
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1 sm:justify-center">
              {items.map((it, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === index}
                  className={cn(
                    "relative h-12 w-20 shrink-0 overflow-hidden rounded-md border transition",
                    i === index ? "border-accent" : "border-line opacity-50 hover:opacity-100",
                  )}
                >
                  <Image src={it.src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
