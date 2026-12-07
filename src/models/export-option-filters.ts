import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify ENABLED or DISABLED to identify certificates that can be exported. */
export const ExportOptionFilters = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ExportOptionFilters =
  | (typeof ExportOptionFilters)[keyof typeof ExportOptionFilters]
  | (string & {});

export const exportOptionFiltersSchema: EnumSchema<ExportOptionFilters> =
  s.enumOf<ExportOptionFilters>(ExportOptionFilters);
