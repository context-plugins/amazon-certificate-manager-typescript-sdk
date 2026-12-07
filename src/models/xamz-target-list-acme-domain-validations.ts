import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAcmeDomainValidations = {
  CertificateManagerListAcmeDomainValidations: "CertificateManager.ListAcmeDomainValidations",
} as const;
export type XAmzTargetListAcmeDomainValidations =
  | (typeof XAmzTargetListAcmeDomainValidations)[keyof typeof XAmzTargetListAcmeDomainValidations]
  | (string & {});

export const xAmzTargetListAcmeDomainValidationsSchema: EnumSchema<XAmzTargetListAcmeDomainValidations> =
  s.enumOf<XAmzTargetListAcmeDomainValidations>(XAmzTargetListAcmeDomainValidations);
