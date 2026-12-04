import { Disclosure } from "@/components/Disclosure";
import { light, toys } from "@/lib/catalog";
import { pageMeta } from "@/lib/seo-copy";
import { SharedList } from "./SharedList";
// One static page serves every /l/<id> link (see the rewrite in netlify.toml).
export const metadata = pageMeta("/l", false);
export default function Page() {
  return (<><SharedList items={light(toys)} /><div className="mt-6"><Disclosure /></div></>);
}
