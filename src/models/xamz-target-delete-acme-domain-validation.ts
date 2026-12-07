import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAcmeDomainValidation = {
  CertificateManagerDeleteAcmeDomainValidation: "CertificateManager.DeleteAcmeDomainValidation",
} as const;
export type XAmzTargetDeleteAcmeDomainValidation =
  | (typeof XAmzTargetDeleteAcmeDomainValidation)[keyof typeof XAmzTargetDeleteAcmeDomainValidation]
  | (string & {});

export const xAmzTargetDeleteAcmeDomainValidationSchema: EnumSchema<XAmzTargetDeleteAcmeDomainValidation> =
  s.enumOf<XAmzTargetDeleteAcmeDomainValidation>(XAmzTargetDeleteAcmeDomainValidation);
