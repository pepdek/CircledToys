// The brand mark: a hand-drawn, open-ended marker loop.
export function Loop({ width = 6, draw = false }: { width?: number; draw?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 100" preserveAspectRatio="none" className={`loop pointer-events-none absolute inset-0 h-full w-full overflow-visible ${draw ? "loop-draw" : ""}`}>
      <path d="M62 10C120 -2 196 14 196 48C196 80 142 96 94 95C40 94 4 78 5 52C6 24 52 6 118 7C140 8 158 11 170 17" fill="none" stroke="#d42a1e" strokeWidth={width} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
export function Logo() {
  return <span className="relative inline-block px-2.5 py-1.5 text-xl font-black sm:px-4 sm:py-2 sm:text-3xl leading-none tracking-tighter">circled<Loop width={4} /></span>;
}
