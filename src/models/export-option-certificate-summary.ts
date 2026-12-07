import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates if export is enabled for the certificate. */
export const ExportOptionCertificateSummary = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ExportOptionCertificateSummary =
  | (typeof ExportOptionCertificateSummary)[keyof typeof ExportOptionCertificateSummary]
  | (string & {});

export const exportOptionCertificateSummarySchema: EnumSchema<ExportOptionCertificateSummary> =
  s.enumOf<ExportOptionCertificateSummary>(ExportOptionCertificateSummary);
