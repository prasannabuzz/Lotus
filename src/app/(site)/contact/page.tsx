import { getActive } from "@/lib/content";
import { resolveRoute } from "@/site/routes";

const route = resolveRoute(["contact"])!;

export const metadata = route.meta;

export default function Page() {
  return route.render(getActive().design);
}
