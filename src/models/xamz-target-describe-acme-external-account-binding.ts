import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAcmeExternalAccountBinding = {
  CertificateManagerDescribeAcmeExternalAccountBinding:
    "CertificateManager.DescribeAcmeExternalAccountBinding",
} as const;
export type XAmzTargetDescribeAcmeExternalAccountBinding =
  | (typeof XAmzTargetDescribeAcmeExternalAccountBinding)[keyof typeof XAmzTargetDescribeAcmeExternalAccountBinding]
  | (string & {});

export const xAmzTargetDescribeAcmeExternalAccountBindingSchema: EnumSchema<XAmzTargetDescribeAcmeExternalAccountBinding> =
  s.enumOf<XAmzTargetDescribeAcmeExternalAccountBinding>(XAmzTargetDescribeAcmeExternalAccountBinding);
