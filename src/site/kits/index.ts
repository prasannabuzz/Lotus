import type { DesignId } from "@/lib/designs";
import type { Kit } from "../kit";
import { advisory } from "./advisory";
import { editorial } from "./editorial";
import { showcase } from "./showcase";

/** Kits for the concepts built from shared page outlines. Concept 1 has hand-built pages instead. */
export const kits: Partial<Record<DesignId, Kit>> = { "2": editorial, "3": showcase, "4": advisory };
