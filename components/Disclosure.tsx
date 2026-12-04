export function Disclosure({ short = false }: { short?: boolean }) {
  return (
    <p className="text-xs text-ink/70" role="note">
      {short ? "As an Amazon Associate we earn from qualifying purchases. eBay links may earn us a commission too." : "Circled Toys is a participant in the Amazon Services LLC Associates Program. As an Amazon Associate we earn from qualifying purchases, at no extra cost to you. We are also an eBay Partner Network affiliate, so we earn a commission when you buy on eBay through our links, also at no extra cost to you. We don't show prices; tap through to see the current price on Amazon or eBay."}
    </p>
  );
}
