"use client";
import Link from "next/link";
import { useCircled } from "@/lib/circled";
export function HeaderList() {
  const n = useCircled().length;
  return <Link href="/circled" className="inline-flex min-h-11 items-center rounded-md bg-accent px-4 font-extrabold text-white">My circled page ({n})</Link>;
}
