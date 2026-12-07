import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAcmeExternalAccountBindingCredentials = {
  CertificateManagerGetAcmeExternalAccountBindingCredentials:
    "CertificateManager.GetAcmeExternalAccountBindingCredentials",
} as const;
export type XAmzTargetGetAcmeExternalAccountBindingCredentials =
  | (typeof XAmzTargetGetAcmeExternalAccountBindingCredentials)[keyof typeof XAmzTargetGetAcmeExternalAccountBindingCredentials]
  | (string & {});

export const xAmzTargetGetAcmeExternalAccountBindingCredentialsSchema: EnumSchema<XAmzTargetGetAcmeExternalAccountBindingCredentials> =
  s.enumOf<XAmzTargetGetAcmeExternalAccountBindingCredentials>(
    XAmzTargetGetAcmeExternalAccountBindingCredentials,
  );
