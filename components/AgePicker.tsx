import Link from "next/link";
import { AGE_COPY } from "@/lib/copy";
import { ageList, ageName } from "@/lib/age";
// Plain links, no client code: one tap goes to that age's page.
export function AgePicker({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="How old is your kid?" className={`grid grid-cols-7 gap-1 max-[340px]:grid-cols-5 sm:flex sm:flex-wrap sm:gap-2 ${className}`}>
      {ageList.map(a => (
        <li key={a}><Link href={`/ages/${a}`} className="inline-flex aspect-square min-h-11 w-full items-center justify-center sm:size-12 sm:w-auto rounded-full border-2 border-ink bg-white text-lg font-extrabold hover:bg-ink hover:text-white" aria-label={`Toys for ${AGE_COPY[a].label}`}>{ageName(a)}</Link></li>
      ))}
    </ul>
  );
}
