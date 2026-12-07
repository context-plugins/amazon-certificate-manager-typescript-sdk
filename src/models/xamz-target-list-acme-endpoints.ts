import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAcmeEndpoints = {
  CertificateManagerListAcmeEndpoints: "CertificateManager.ListAcmeEndpoints",
} as const;
export type XAmzTargetListAcmeEndpoints =
  | (typeof XAmzTargetListAcmeEndpoints)[keyof typeof XAmzTargetListAcmeEndpoints]
  | (string & {});

export const xAmzTargetListAcmeEndpointsSchema: EnumSchema<XAmzTargetListAcmeEndpoints> =
  s.enumOf<XAmzTargetListAcmeEndpoints>(XAmzTargetListAcmeEndpoints);
