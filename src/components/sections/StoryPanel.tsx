"use client";

import { useRef, useState } from "react";

import Button from "@/components/ui/Button";
import HandNote from "@/components/ui/HandNote";
import SheetLabel from "@/components/ui/SheetLabel";
import { master } from "@/data/master";

const PANEL_ID = "story-panel";
const TITLE_ID = "story-title";

/** Full biography in a native <dialog>; animation and scroll lock are in globals.css. */
export default function StoryPanel() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { story } = master;

  const open = () => {
    dialogRef.current?.showModal();
    dialogRef.current?.scrollTo(0, 0);
    setIsOpen(true);
  };

  const close = () => dialogRef.current?.close();

  return (
    <>
      <Button
        variant="hand-link"
        onClick={open}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        className="min-h-11 cursor-pointer self-start"
      >
        {story.openLabel}
      </Button>

      <dialog
        ref={dialogRef}
        id={PANEL_ID}
        aria-labelledby={TITLE_ID}
        onClose={() => setIsOpen(false)}
        // A click on the dialog element itself means a click on the backdrop
        onClick={(e) => e.target === e.currentTarget && close()}
        className="side-panel overflow-y-auto overscroll-contain border-line-2 bg-paper p-0 text-text sm:w-[560px] sm:border-l"
      >
        <div className="min-h-full paper-grid px-6 pb-14 sm:px-12">
          <div className="sticky top-0 z-10 -mx-6 flex items-center justify-between bg-paper px-6 py-4 sm:-mx-12 sm:px-12">
            <SheetLabel>{story.label}</SheetLabel>
            <button
              type="button"
              onClick={close}
              aria-label="Закрыть историю"
              className="-mr-3 flex size-11 shrink-0 cursor-pointer flex-col items-center justify-center text-text-dim transition-colors hover:text-gold"
            >
              <span className="block h-px w-6 translate-y-px rotate-45 bg-current" />
              <span className="block h-px w-6 -translate-y-px -rotate-45 bg-current" />
            </button>
          </div>

          <h2
            id={TITLE_ID}
            className="mt-8 font-display text-[clamp(48px,12vw,72px)] leading-[0.9] font-light"
          >
            {story.title[0]}
            <em className="text-gold italic">{story.title[1]}</em>
          </h2>

          <div className="mt-10 flex flex-col gap-10">
            {story.chapters.map((chapter) => (
              <section
                key={chapter.title}
                className="border-t border-line-3 pt-5"
              >
                <h3 className="font-display text-[28px] leading-[1.15]">
                  {chapter.title}
                </h3>
                {chapter.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-base leading-[1.85] font-light text-text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
                {chapter.note && (
                  <HandNote rotate={-1} className="mt-5 text-[28px]">
                    {chapter.note}
                  </HandNote>
                )}
              </section>
            ))}
          </div>

          <Button asChild className="mt-12 w-full sm:w-auto">
            <a href={story.cta.href} onClick={close}>
              {story.cta.label}
            </a>
          </Button>
        </div>
      </dialog>
    </>
  );
}
