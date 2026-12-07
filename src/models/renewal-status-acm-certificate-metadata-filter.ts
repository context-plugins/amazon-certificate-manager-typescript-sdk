import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by certificate renewal status. */
export const RenewalStatusAcmCertificateMetadataFilter = {
  PendingAutoRenewal: "PENDING_AUTO_RENEWAL",
  PendingValidation: "PENDING_VALIDATION",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type RenewalStatusAcmCertificateMetadataFilter =
  | (typeof RenewalStatusAcmCertificateMetadataFilter)[keyof typeof RenewalStatusAcmCertificateMetadataFilter]
  | (string & {});

export const renewalStatusAcmCertificateMetadataFilterSchema: EnumSchema<RenewalStatusAcmCertificateMetadataFilter> =
  s.enumOf<RenewalStatusAcmCertificateMetadataFilter>(RenewalStatusAcmCertificateMetadataFilter);
