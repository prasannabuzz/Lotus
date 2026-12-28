import { Chrome } from "@/components/chrome";
import { getActive } from "@/lib/content";

/** The normal site addresses, shown in the layout concept that is in use. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <Chrome design={getActive().design}>{children}</Chrome>;
}
