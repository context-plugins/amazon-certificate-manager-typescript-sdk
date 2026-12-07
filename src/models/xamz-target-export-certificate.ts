import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportCertificate = {
  CertificateManagerExportCertificate: "CertificateManager.ExportCertificate",
} as const;
export type XAmzTargetExportCertificate =
  | (typeof XAmzTargetExportCertificate)[keyof typeof XAmzTargetExportCertificate]
  | (string & {});

export const xAmzTargetExportCertificateSchema: EnumSchema<XAmzTargetExportCertificate> =
  s.enumOf<XAmzTargetExportCertificate>(XAmzTargetExportCertificate);
