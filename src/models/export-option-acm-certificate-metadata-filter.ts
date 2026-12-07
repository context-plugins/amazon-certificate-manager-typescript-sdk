import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by certificate export option. */
export const ExportOptionAcmCertificateMetadataFilter = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ExportOptionAcmCertificateMetadataFilter =
  | (typeof ExportOptionAcmCertificateMetadataFilter)[keyof typeof ExportOptionAcmCertificateMetadataFilter]
  | (string & {});

export const exportOptionAcmCertificateMetadataFilterSchema: EnumSchema<ExportOptionAcmCertificateMetadataFilter> =
  s.enumOf<ExportOptionAcmCertificateMetadataFilter>(ExportOptionAcmCertificateMetadataFilter);
