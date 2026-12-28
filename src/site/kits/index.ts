import type { DesignId } from "@/lib/designs";
import type { Kit } from "../kit";
import { advisory } from "./advisory";
import { blueprint } from "./blueprint";
import { editorial } from "./editorial";
import { partner } from "./partner";
import { showcase } from "./showcase";
import { strategy } from "./strategy";
import { system } from "./system";

/** Kits for the concepts built from shared page outlines. Concept 1 has hand-built pages instead. */
export const kits: Partial<Record<DesignId, Kit>> = {
  "2": editorial,
  "3": showcase,
  "4": advisory,
  "5": strategy,
  "6": blueprint,
  "7": partner,
  "8": system,
};
