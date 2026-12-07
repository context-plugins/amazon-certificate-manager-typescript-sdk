import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRevokeCertificate = {
  CertificateManagerRevokeCertificate: "CertificateManager.RevokeCertificate",
} as const;
export type XAmzTargetRevokeCertificate =
  | (typeof XAmzTargetRevokeCertificate)[keyof typeof XAmzTargetRevokeCertificate]
  | (string & {});

export const xAmzTargetRevokeCertificateSchema: EnumSchema<XAmzTargetRevokeCertificate> =
  s.enumOf<XAmzTargetRevokeCertificate>(XAmzTargetRevokeCertificate);
