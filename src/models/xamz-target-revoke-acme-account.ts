import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRevokeAcmeAccount = {
  CertificateManagerRevokeAcmeAccount: "CertificateManager.RevokeAcmeAccount",
} as const;
export type XAmzTargetRevokeAcmeAccount =
  | (typeof XAmzTargetRevokeAcmeAccount)[keyof typeof XAmzTargetRevokeAcmeAccount]
  | (string & {});

export const xAmzTargetRevokeAcmeAccountSchema: EnumSchema<XAmzTargetRevokeAcmeAccount> =
  s.enumOf<XAmzTargetRevokeAcmeAccount>(XAmzTargetRevokeAcmeAccount);
