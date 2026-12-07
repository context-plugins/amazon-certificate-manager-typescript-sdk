import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by certificate status. */
export const StatusAcmCertificateMetadataFilter = {
  PendingValidation: "PENDING_VALIDATION",
  Issued: "ISSUED",
  Inactive: "INACTIVE",
  Expired: "EXPIRED",
  ValidationTimedOut: "VALIDATION_TIMED_OUT",
  Revoked: "REVOKED",
  Failed: "FAILED",
} as const;
export type StatusAcmCertificateMetadataFilter =
  | (typeof StatusAcmCertificateMetadataFilter)[keyof typeof StatusAcmCertificateMetadataFilter]
  | (string & {});

export const statusAcmCertificateMetadataFilterSchema: EnumSchema<StatusAcmCertificateMetadataFilter> =
  s.enumOf<StatusAcmCertificateMetadataFilter>(StatusAcmCertificateMetadataFilter);
