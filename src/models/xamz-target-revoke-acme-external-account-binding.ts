import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRevokeAcmeExternalAccountBinding = {
  CertificateManagerRevokeAcmeExternalAccountBinding: "CertificateManager.RevokeAcmeExternalAccountBinding",
} as const;
export type XAmzTargetRevokeAcmeExternalAccountBinding =
  | (typeof XAmzTargetRevokeAcmeExternalAccountBinding)[keyof typeof XAmzTargetRevokeAcmeExternalAccountBinding]
  | (string & {});

export const xAmzTargetRevokeAcmeExternalAccountBindingSchema: EnumSchema<XAmzTargetRevokeAcmeExternalAccountBinding> =
  s.enumOf<XAmzTargetRevokeAcmeExternalAccountBinding>(XAmzTargetRevokeAcmeExternalAccountBinding);
