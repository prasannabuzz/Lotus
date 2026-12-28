import { getActive } from "@/lib/content";
import { resolveRoute } from "@/site/routes";

export default function Page() {
  return resolveRoute([])!.render(getActive().design);
}
