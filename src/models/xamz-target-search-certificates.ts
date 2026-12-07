import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSearchCertificates = {
  CertificateManagerSearchCertificates: "CertificateManager.SearchCertificates",
} as const;
export type XAmzTargetSearchCertificates =
  | (typeof XAmzTargetSearchCertificates)[keyof typeof XAmzTargetSearchCertificates]
  | (string & {});

export const xAmzTargetSearchCertificatesSchema: EnumSchema<XAmzTargetSearchCertificates> =
  s.enumOf<XAmzTargetSearchCertificates>(XAmzTargetSearchCertificates);
