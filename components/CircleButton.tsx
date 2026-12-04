"use client";
import { toggle, useCircled } from "@/lib/circled";
import { Loop } from "./Loop";
export function CircleButton({ slug, name }: { slug: string; name: string }) {
  const on = useCircled().includes(slug);
  return (
    <button type="button" aria-pressed={on} onClick={() => toggle(slug)} className={`relative min-h-11 rounded-md border-2 border-brand px-5 sm:min-h-12 font-extrabold ${on ? "bg-brand text-white" : "bg-white text-[#b01f15]"}`}>
      {on ? "Circled" : "Circle it"}<span className="sr-only"> {name}</span>
    </button>
  );
}
export function CircleMark({ slug }: { slug: string }) {
  return useCircled().includes(slug) ? <Loop width={5} draw /> : null;
}
