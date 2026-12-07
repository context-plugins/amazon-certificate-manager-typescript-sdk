import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCertificateDomainValidations = {
  CertificateManagerListCertificateDomainValidations: "CertificateManager.ListCertificateDomainValidations",
} as const;
export type XAmzTargetListCertificateDomainValidations =
  | (typeof XAmzTargetListCertificateDomainValidations)[keyof typeof XAmzTargetListCertificateDomainValidations]
  | (string & {});

export const xAmzTargetListCertificateDomainValidationsSchema: EnumSchema<XAmzTargetListCertificateDomainValidations> =
  s.enumOf<XAmzTargetListCertificateDomainValidations>(XAmzTargetListCertificateDomainValidations);
