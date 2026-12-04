import Link from "next/link";
// A hanging aisle sign in our own colors: ink plate, sun-yellow number, Archivo. No red here: red means circled.
export function AisleSign({ n, name, count, href }: { n: number; name: string; count: number; href: string }) {
  return (
    <div className="aisle">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-4 border-ink bg-ink px-3 py-2 sm:gap-x-4 sm:px-4 sm:py-3 text-white shadow-[5px_5px_0_var(--color-sun)]">
        <span aria-hidden="true" className="flex size-11 flex-none sm:size-12 flex-col items-center justify-center bg-sun leading-none text-ink">
          <span className="text-[10px] font-extrabold tracking-widest">AISLE</span>
          <span className="text-2xl font-black">{String(n).padStart(2, "0")}</span>
        </span>
        <h3 className="min-w-0 flex-1 text-lg font-black uppercase leading-tight tracking-wide sm:min-w-[10rem] sm:text-3xl"><span className="sr-only">Aisle {n}: </span>{name}</h3>
        <Link href={href} className="inline-flex min-h-11 flex-none items-center justify-center gap-1 border-2 border-white px-3 text-sm font-extrabold hover:bg-white hover:text-ink sm:gap-2 sm:px-4 sm:text-base">
          See all {count}<span aria-hidden="true">→</span><span className="sr-only"> {name}</span>
        </Link>
      </div>
    </div>
  );
}
