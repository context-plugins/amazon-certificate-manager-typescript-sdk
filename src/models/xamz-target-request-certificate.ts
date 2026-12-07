import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRequestCertificate = {
  CertificateManagerRequestCertificate: "CertificateManager.RequestCertificate",
} as const;
export type XAmzTargetRequestCertificate =
  | (typeof XAmzTargetRequestCertificate)[keyof typeof XAmzTargetRequestCertificate]
  | (string & {});

export const xAmzTargetRequestCertificateSchema: EnumSchema<XAmzTargetRequestCertificate> =
  s.enumOf<XAmzTargetRequestCertificate>(XAmzTargetRequestCertificate);
