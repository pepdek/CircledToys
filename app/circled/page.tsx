import { Disclosure } from "@/components/Disclosure";
import { light, toys } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo-copy";
import { CircledList } from "./CircledList";
export const metadata = pageMeta("/circled", false);
export default function Page() {
  return (<><CircledList items={light(toys)} /><div className="mt-6"><Disclosure /></div></>);
}
