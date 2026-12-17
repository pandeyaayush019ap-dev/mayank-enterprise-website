"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Info, X } from "lucide-react";
import type { GalleryItem } from "@/types/product";

interface WorkGalleryClientProps {
  items: GalleryItem[];
  compact?: boolean;
}

export function WorkGalleryClient({
  items,
  compact = false,
}: WorkGalleryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const categories = [
    "All",
    ...Array.from(new Set(items.map((item) => item.category))),
  ];

  const visibleItems =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeItem && !dialog.open) {
      dialog.showModal();
    } else if (!activeItem && dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = "";
      setActiveItem(null);
    };

    dialog.addEventListener("close", onClose);

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (
        !("closedBy" in HTMLDialogElement.prototype) &&
        pressedOutside &&
        isOutside(e)
      ) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);

    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <div className="space-y-7">
      {!compact ? (
        <div className="flex items-start gap-3 border border-[#11112D]/15 bg-white p-4 text-sm">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-[#6B287F]"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-[#11112D]">
              Asset Transparency Notice
            </p>
            <p className="mt-0.5 text-[#4A4A68]">
              This showcase presents Mayank Enterprise&apos;s supplied corporate
              poster alongside representative operational environments across
              warehousing, industrial hardware, welding, cutting machinery, and
              PPE. Owner-supplied facility photography can replace illustrative
              frames prior to launch.
            </p>
          </div>
        </div>
      ) : null}

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter gallery by environment"
      >
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={active}
              className={`inline-flex min-h-[38px] items-center rounded-[2px] border px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                active
                  ? "border-[#11112D] bg-[#11112D] text-white"
                  : "border-[#11112D]/15 bg-white text-[#11112D] hover:border-[#42115D]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div
        className={`grid gap-6 sm:grid-cols-2 ${
          compact ? "lg:grid-cols-2" : "lg:grid-cols-3"
        }`}
      >
        {visibleItems.map((item) => (
          <figure
            key={item.id}
            className="group flex flex-col border border-[#11112D]/15 bg-white transition-colors hover:border-[#42115D]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#11112D]/10 bg-[#11112D]">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {/* Voltline Nº 01 tag */}
              <div className="absolute top-3 left-3 border border-[#11112D]/20 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#11112D] shadow-sm">
                Nº {item.indexCode} · {item.category}
              </div>
              {/* Steelcraft bottom-right arrow inspect button */}
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                aria-label={`Inspect larger view of ${item.title}`}
                className="absolute right-0 bottom-0 inline-flex h-11 w-11 items-center justify-center bg-[#42115D] text-white transition-colors hover:bg-[#6B287F]"
              >
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <figcaption className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B287F]">
                  <span>
                    {item.isSuppliedAsset
                      ? "Supplied Company Asset"
                      : "Representative Environment"}
                  </span>
                </div>
                <h3 className="mt-1.5 font-heading text-base font-bold text-[#11112D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4A68]">
                  {item.caption}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Native top-layer modal lightbox */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[min(94dvw,54rem)] max-h-[92dvh] overflow-y-auto rounded-[2px] border border-[#11112D]/20 bg-white p-0 text-[#11112D] shadow-2xl"
      >
        {activeItem ? (
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#11112D] px-6 py-4 text-white">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C59CE0]">
                  Nº {activeItem.indexCode} · {activeItem.category}
                </p>
                <h1 id={titleId} className="font-heading text-lg font-bold">
                  {activeItem.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full bg-[#11112D]">
              <Image
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fill
                sizes="(max-width: 1024px) 94vw, 864px"
                className="object-contain"
              />
            </div>
            <p className="p-6 text-sm leading-relaxed text-[#4A4A68]">
              {activeItem.caption}
            </p>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
