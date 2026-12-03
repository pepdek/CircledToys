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
  return <Link href="/circled" className="inline-flex min-h-11 items-center rounded-md bg-accent px-4 font-extrabold text-white">My circled page ({list.length})</Link>;
}
