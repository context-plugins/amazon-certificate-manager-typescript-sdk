import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateAcmeEndpoint = {
  CertificateManagerUpdateAcmeEndpoint: "CertificateManager.UpdateAcmeEndpoint",
} as const;
export type XAmzTargetUpdateAcmeEndpoint =
  | (typeof XAmzTargetUpdateAcmeEndpoint)[keyof typeof XAmzTargetUpdateAcmeEndpoint]
  | (string & {});

export const xAmzTargetUpdateAcmeEndpointSchema: EnumSchema<XAmzTargetUpdateAcmeEndpoint> =
  s.enumOf<XAmzTargetUpdateAcmeEndpoint>(XAmzTargetUpdateAcmeEndpoint);
