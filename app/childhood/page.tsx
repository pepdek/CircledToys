import { light, toys } from "@/lib/catalog";
import { meta } from "@/lib/meta";
import { Mapper } from "./Mapper";
export const metadata = meta("Toys From Your Childhood", "Enter your birth year and see the 1986–2006 toys you grew up with.", "/childhood");
export default function Page() {
  return (<><h1 className="mb-2 text-3xl font-extrabold">Match my childhood</h1><p className="mb-4 max-w-2xl">Enter your birth year (or your child&apos;s, to see what you played with at the same age) and we&apos;ll show the toys from ages 5–12.</p><Mapper items={light(toys)} /></>);
}
