import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAcmeDomainValidation = {
  CertificateManagerDescribeAcmeDomainValidation: "CertificateManager.DescribeAcmeDomainValidation",
} as const;
export type XAmzTargetDescribeAcmeDomainValidation =
  | (typeof XAmzTargetDescribeAcmeDomainValidation)[keyof typeof XAmzTargetDescribeAcmeDomainValidation]
  | (string & {});

export const xAmzTargetDescribeAcmeDomainValidationSchema: EnumSchema<XAmzTargetDescribeAcmeDomainValidation> =
  s.enumOf<XAmzTargetDescribeAcmeDomainValidation>(XAmzTargetDescribeAcmeDomainValidation);
