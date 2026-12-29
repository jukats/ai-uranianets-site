import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { loopPosition } from "@/lib/gallery-loop";

export type GalleryPhoto = { src: string; width: number; height: number; alt: string };

export function GalleryCarousel({ photos }: { photos: GalleryPhoto[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    const el = viewport.current;
    if (!el || photos.length === 0) return;
    let timer: ReturnType<typeof setTimeout>;
    let frame = 0;
    let resetting = false;
    const cycle = () => {
      const first = el.children[0];
      const next = el.children[photos.length];
      return first instanceof HTMLElement && next instanceof HTMLElement ? next.offsetLeft - first.offsetLeft : 0;
    };
    const reset = (initial = false) => {
      const width = cycle();
      if (!width) return;
      const target = initial ? width * 2 : loopPosition(el.scrollLeft, width);
      if (Math.abs(target - el.scrollLeft) < 0.5) return;
      resetting = true;
      el.classList.add("gallery-resetting");
      el.scrollTo({ left: target, behavior: "instant" });
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.classList.remove("gallery-resetting");
        resetting = false;
      });
    };
    const scroll = () => {
      if (resetting) return;
      const width = cycle();
      if (width && (el.scrollLeft < width * 0.5 || el.scrollLeft > width * 3.5)) reset();
      clearTimeout(timer);
      timer = setTimeout(() => reset(), 180);
    };
    reset(true);
    const resize = new ResizeObserver(() => reset(true));
    resize.observe(el);
    el.addEventListener("scroll", scroll, { passive: true });
    return () => { clearTimeout(timer); cancelAnimationFrame(frame); resize.disconnect(); el.removeEventListener("scroll", scroll); };
  }, [photos]);

  const move = (direction: -1 | 1) => {
    const el = viewport.current;
    if (!el) return;
    const cards = Array.from(el.children).filter((card): card is HTMLElement => card instanceof HTMLElement);
    const current = cards.reduce((best, card, i) => Math.abs(card.offsetLeft - el.scrollLeft) < Math.abs((cards[best]?.offsetLeft ?? 0) - el.scrollLeft) ? i : best, 0);
    const target = cards[current + direction];
    if (target) el.scrollTo({ left: target.offsetLeft, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <>
      <div className="gallery-shell">
        <div ref={viewport} className="gallery-track" aria-label="Галерея робіт зі штучним інтелектом">
          {Array.from({ length: 5 }, (_, copy) => photos.map((photo, i) => (
            <button type="button" key={`${copy}-${i}`} className="gborder gallery-card" data-photo-index={i} aria-label={photo.alt}
              onClick={(event) => { opener.current = event.currentTarget; setSelected(photo); }}>
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" draggable={false} />
            </button>
          )))}
        </div>
      </div>
      <div className="gallery-controls">
        <button type="button" className="gallery-arrow" aria-label="Попереднє зображення" title="Попереднє зображення" onClick={() => move(-1)}><ArrowLeft /></button>
        <button type="button" className="gallery-arrow" aria-label="Наступне зображення" title="Наступне зображення" onClick={() => move(1)}><ArrowRight /></button>
      </div>
      <Dialog.Root open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="gallery-overlay" />
          <Dialog.Content className="gallery-lightbox" aria-describedby={undefined} onCloseAutoFocus={(event) => { event.preventDefault(); opener.current?.focus({ preventScroll: true }); }}>
            <Dialog.Title className="sr-only">{selected?.alt}</Dialog.Title>
            {selected && <img src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} />}
            <Dialog.Close asChild><button type="button" className="gallery-arrow gallery-close" aria-label="Закрити зображення" title="Закрити зображення"><X /></button></Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
