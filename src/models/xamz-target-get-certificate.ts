import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetCertificate = {
  CertificateManagerGetCertificate: "CertificateManager.GetCertificate",
} as const;
export type XAmzTargetGetCertificate =
  | (typeof XAmzTargetGetCertificate)[keyof typeof XAmzTargetGetCertificate]
  | (string & {});

export const xAmzTargetGetCertificateSchema: EnumSchema<XAmzTargetGetCertificate> =
  s.enumOf<XAmzTargetGetCertificate>(XAmzTargetGetCertificate);
