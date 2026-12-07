import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAcmeEndpoint = {
  CertificateManagerDescribeAcmeEndpoint: "CertificateManager.DescribeAcmeEndpoint",
} as const;
export type XAmzTargetDescribeAcmeEndpoint =
  | (typeof XAmzTargetDescribeAcmeEndpoint)[keyof typeof XAmzTargetDescribeAcmeEndpoint]
  | (string & {});

export const xAmzTargetDescribeAcmeEndpointSchema: EnumSchema<XAmzTargetDescribeAcmeEndpoint> =
  s.enumOf<XAmzTargetDescribeAcmeEndpoint>(XAmzTargetDescribeAcmeEndpoint);
