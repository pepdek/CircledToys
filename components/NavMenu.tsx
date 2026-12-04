"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
// Phones only: the two nav links behind one text button. Closes when the page changes, because the header persists across pages.
export function NavMenu() {
  const [open, setOpen] = useState(false), path = usePathname();
  useEffect(() => setOpen(false), [path]);
  return (
    <div className="relative sm:hidden">
      <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(o => !o)} className="min-h-11 rounded-md border-2 border-ink px-2 text-[15px] font-extrabold">Menu</button>
      {open && (
        <nav id="menu" aria-label="Main" className="absolute right-0 top-full z-20 mt-2 flex w-48 flex-col border-2 border-ink bg-white font-extrabold shadow-[4px_4px_0_var(--color-sun)]">
          <Link href="/browse" className="flex min-h-11 items-center px-4">Shop by age</Link>
          <Link href="/how-we-choose" className="flex min-h-11 items-center border-t border-ink/20 px-4">How we pick</Link>
        </nav>
      )}
    </div>
  );
}
