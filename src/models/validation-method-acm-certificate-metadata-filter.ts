import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by validation method. */
export const ValidationMethodAcmCertificateMetadataFilter = {
  Email: "EMAIL",
  Dns: "DNS",
  Http: "HTTP",
} as const;
export type ValidationMethodAcmCertificateMetadataFilter =
  | (typeof ValidationMethodAcmCertificateMetadataFilter)[keyof typeof ValidationMethodAcmCertificateMetadataFilter]
  | (string & {});

export const validationMethodAcmCertificateMetadataFilterSchema: EnumSchema<ValidationMethodAcmCertificateMetadataFilter> =
  s.enumOf<ValidationMethodAcmCertificateMetadataFilter>(ValidationMethodAcmCertificateMetadataFilter);
