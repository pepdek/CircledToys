"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useCircled } from "@/lib/circled";
import { myShare, publish } from "@/lib/share";
export function HeaderList() {
  const list = useCircled();
  // Once a short link exists, keep it current from whatever page the circling happens on.
  const saved = list.join(",");
  useEffect(() => {
    if (!myShare() || !localStorage.getItem("circled")) return;
    const t = setTimeout(() => publish(saved ? saved.split(",") : []).catch(() => { /* retried on the next change or page load */ }), 600);
    return () => clearTimeout(t);
  }, [saved]);
  return <Link href="/circled" className="inline-flex min-h-11 flex-none items-center rounded-md bg-accent px-2 text-[15px] font-extrabold text-white sm:px-4 sm:text-base"><span className="max-[340px]:sr-only sm:hidden">Circled</span><span className="hidden sm:inline">My circled page</span>&nbsp;({list.length})</Link>;
}
