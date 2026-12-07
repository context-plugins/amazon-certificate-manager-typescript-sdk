import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of update that was requested for the certificate. The following are valid values:
 * DOMAIN_VALIDATION_METHOD – The update changes the domain validation method for the certificate.
 */
export const TypeUpdateSummary = {
  DomainValidationMethod: "DOMAIN_VALIDATION_METHOD",
} as const;
export type TypeUpdateSummary = (typeof TypeUpdateSummary)[keyof typeof TypeUpdateSummary] | (string & {});

export const typeUpdateSummarySchema: EnumSchema<TypeUpdateSummary> =
  s.enumOf<TypeUpdateSummary>(TypeUpdateSummary);
