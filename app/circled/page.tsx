import { Disclosure } from "@/components/Disclosure";
import { light, toys } from "@/lib/catalog";
import { meta } from "@/lib/meta";
import { CircledList } from "./CircledList";
export const metadata = { ...meta("Circled page", "A list of circled toys to share with family.", "/circled"), robots: { index: false, follow: true } };
export default function Page() {
  return (<><CircledList items={light(toys)} /><div className="mt-6"><Disclosure /></div></>);
}
