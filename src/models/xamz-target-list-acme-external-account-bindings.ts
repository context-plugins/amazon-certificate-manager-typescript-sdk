import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAcmeExternalAccountBindings = {
  CertificateManagerListAcmeExternalAccountBindings: "CertificateManager.ListAcmeExternalAccountBindings",
} as const;
export type XAmzTargetListAcmeExternalAccountBindings =
  | (typeof XAmzTargetListAcmeExternalAccountBindings)[keyof typeof XAmzTargetListAcmeExternalAccountBindings]
  | (string & {});

export const xAmzTargetListAcmeExternalAccountBindingsSchema: EnumSchema<XAmzTargetListAcmeExternalAccountBindings> =
  s.enumOf<XAmzTargetListAcmeExternalAccountBindings>(XAmzTargetListAcmeExternalAccountBindings);
