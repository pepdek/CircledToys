import { Disclosure } from "@/components/Disclosure";
import { light, toys } from "@/lib/catalog";
import { meta } from "@/lib/meta";
import { SharedList } from "./SharedList";
// One static page serves every /l/<id> link (see the rewrite in netlify.toml).
export const metadata = { ...meta("Someone circled some toys", "Open the list and claim one, so nobody buys it twice.", "/l"), robots: { index: false, follow: false } };
export default function Page() {
  return (<><SharedList items={light(toys)} /><div className="mt-6"><Disclosure /></div></>);
}
