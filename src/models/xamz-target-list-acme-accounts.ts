import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAcmeAccounts = {
  CertificateManagerListAcmeAccounts: "CertificateManager.ListAcmeAccounts",
} as const;
export type XAmzTargetListAcmeAccounts =
  | (typeof XAmzTargetListAcmeAccounts)[keyof typeof XAmzTargetListAcmeAccounts]
  | (string & {});

export const xAmzTargetListAcmeAccountsSchema: EnumSchema<XAmzTargetListAcmeAccounts> =
  s.enumOf<XAmzTargetListAcmeAccounts>(XAmzTargetListAcmeAccounts);
