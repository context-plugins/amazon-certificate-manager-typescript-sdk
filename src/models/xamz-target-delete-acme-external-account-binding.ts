import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteAcmeExternalAccountBinding = {
  CertificateManagerDeleteAcmeExternalAccountBinding: "CertificateManager.DeleteAcmeExternalAccountBinding",
} as const;
export type XAmzTargetDeleteAcmeExternalAccountBinding =
  | (typeof XAmzTargetDeleteAcmeExternalAccountBinding)[keyof typeof XAmzTargetDeleteAcmeExternalAccountBinding]
  | (string & {});

export const xAmzTargetDeleteAcmeExternalAccountBindingSchema: EnumSchema<XAmzTargetDeleteAcmeExternalAccountBinding> =
  s.enumOf<XAmzTargetDeleteAcmeExternalAccountBinding>(XAmzTargetDeleteAcmeExternalAccountBinding);
