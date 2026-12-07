import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAcmeEndpoint = {
  CertificateManagerDeleteAcmeEndpoint: "CertificateManager.DeleteAcmeEndpoint",
} as const;
export type XAmzTargetDeleteAcmeEndpoint =
  | (typeof XAmzTargetDeleteAcmeEndpoint)[keyof typeof XAmzTargetDeleteAcmeEndpoint]
  | (string & {});

export const xAmzTargetDeleteAcmeEndpointSchema: EnumSchema<XAmzTargetDeleteAcmeEndpoint> =
  s.enumOf<XAmzTargetDeleteAcmeEndpoint>(XAmzTargetDeleteAcmeEndpoint);
