import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCertificates = {
  CertificateManagerListCertificates: "CertificateManager.ListCertificates",
} as const;
export type XAmzTargetListCertificates =
  | (typeof XAmzTargetListCertificates)[keyof typeof XAmzTargetListCertificates]
  | (string & {});

export const xAmzTargetListCertificatesSchema: EnumSchema<XAmzTargetListCertificates> =
  s.enumOf<XAmzTargetListCertificates>(XAmzTargetListCertificates);
