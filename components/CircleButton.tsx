"use client";
import { toggle, useCircled } from "@/lib/circled";
import { useLayoutEffect, useRef, useState } from "react";
export function CircleButton({ slug, name, big = false }: { slug: string; name: string; big?: boolean }) {
  const on = useCircled().includes(slug);
  return (
    <button type="button" aria-pressed={on} onClick={() => toggle(slug)} className={`relative rounded-md border-2 border-brand px-5 font-extrabold ${big ? "min-h-14 w-full text-xl sm:w-auto sm:px-12" : "min-h-11 sm:min-h-12"} ${on === big ? "bg-white text-[#b01f15]" : "bg-brand text-white"}`}>
      {on ? "Circled" : "Circle it"}<span className="sr-only"> {name}</span>
    </button>
  );
}
// The red loop is drawn around the title's real size, with fixed-radius corners, so it clears the letters on one line or two.
// It sits PX/PY outside the text box (negative offsets, so layout doesn't move) and ends in a tail that lifts away above the top edge.
const PX = 11, PY = 9, R = 10;
const ring = (w: number, h: number) => {
  const r = Math.min(R, h / 2 - 4), t = 3.5, b = h - 3.5, l = 3.5, e = w - 3.5;
  return `M${l + r + 4} ${t}C${w * .4} ${t - 2} ${w * .7} ${t + .5} ${e - r} ${t}Q${e} ${t} ${e} ${t + r}C${e + 1} ${h * .4} ${e - 1} ${h * .7} ${e} ${b - r}Q${e} ${b} ${e - r} ${b}C${w * .7} ${b + 1} ${w * .4} ${b - 1.5} ${l + r} ${b}Q${l} ${b} ${l} ${b - r}C${l - 1} ${h * .7} ${l + 1} ${h * .35} ${l} ${t + r}Q${l} ${t - .5} ${l + r + 14} ${t - 1.5}C${l + r + 30} ${t - 1.5} ${l + r + 48} ${t - 2} ${l + r + 70} ${t - 2.5}`;
};
export function CircleMark({ slug }: { slug: string }) {
  const on = useCircled().includes(slug), ref = useRef<SVGSVGElement>(null), [size, setSize] = useState<[number, number]>();
  useLayoutEffect(() => {
    const box = ref.current?.parentElement;
    if (!on || !box) return;
    const measure = () => setSize([box.offsetWidth + 2 * PX, box.offsetHeight + 2 * PY]);
    measure();
    const ro = new ResizeObserver(measure); // names re-wrap when the card or screen changes size
    ro.observe(box);
    return () => ro.disconnect();
  }, [on, size === undefined]);
  if (!on) return null;
  return (
    <svg ref={ref} aria-hidden="true" data-ring viewBox={size ? `0 0 ${size[0]} ${size[1]}` : undefined} width={size?.[0]} height={size?.[1]}
      className="loop-draw pointer-events-none absolute overflow-visible" style={{ left: -PX, top: -PY, visibility: size ? "visible" : "hidden" }}>
      {size && <path d={ring(size[0], size[1])} fill="none" stroke="#d42a1e" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}
