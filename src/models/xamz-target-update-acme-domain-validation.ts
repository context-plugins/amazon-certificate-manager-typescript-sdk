import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAcmeDomainValidation = {
  CertificateManagerUpdateAcmeDomainValidation: "CertificateManager.UpdateAcmeDomainValidation",
} as const;
export type XAmzTargetUpdateAcmeDomainValidation =
  | (typeof XAmzTargetUpdateAcmeDomainValidation)[keyof typeof XAmzTargetUpdateAcmeDomainValidation]
  | (string & {});

export const xAmzTargetUpdateAcmeDomainValidationSchema: EnumSchema<XAmzTargetUpdateAcmeDomainValidation> =
  s.enumOf<XAmzTargetUpdateAcmeDomainValidation>(XAmzTargetUpdateAcmeDomainValidation);
