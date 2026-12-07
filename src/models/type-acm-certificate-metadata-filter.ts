import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by certificate type. */
export const TypeAcmCertificateMetadataFilter = {
  Imported: "IMPORTED",
  AmazonIssued: "AMAZON_ISSUED",
  Private: "PRIVATE",
} as const;
export type TypeAcmCertificateMetadataFilter =
  | (typeof TypeAcmCertificateMetadataFilter)[keyof typeof TypeAcmCertificateMetadataFilter]
  | (string & {});

export const typeAcmCertificateMetadataFilterSchema: EnumSchema<TypeAcmCertificateMetadataFilter> =
  s.enumOf<TypeAcmCertificateMetadataFilter>(TypeAcmCertificateMetadataFilter);
