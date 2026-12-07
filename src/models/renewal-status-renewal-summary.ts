import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of ACM's managed renewal of the certificate. */
export const RenewalStatusRenewalSummary = {
  PendingAutoRenewal: "PENDING_AUTO_RENEWAL",
  PendingValidation: "PENDING_VALIDATION",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type RenewalStatusRenewalSummary =
  | (typeof RenewalStatusRenewalSummary)[keyof typeof RenewalStatusRenewalSummary]
  | (string & {});

export const renewalStatusRenewalSummarySchema: EnumSchema<RenewalStatusRenewalSummary> =
  s.enumOf<RenewalStatusRenewalSummary>(RenewalStatusRenewalSummary);
