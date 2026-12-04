"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCircled } from "@/lib/circled";
// A slim bar once something is circled. It is the last thing in the page and sticks to the bottom of the screen, so it never sits on top of the footer or a button that is scrolled to the end.
export function CircledBar() {
  const n = useCircled().length, path = usePathname();
  if (!n || path === "/circled" || /^\/l(\/|$)/.test(path)) return null;
  return (
    <div className="sticky bottom-0 z-10 border-t-[3px] border-ink bg-white px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <p className="font-extrabold" aria-live="polite">{n} circled</p>
        <Link href="/circled" className="inline-flex min-h-11 items-center rounded-md bg-accent px-4 font-extrabold text-white">Send to Grandma</Link>
      </div>
    </div>
  );
}
