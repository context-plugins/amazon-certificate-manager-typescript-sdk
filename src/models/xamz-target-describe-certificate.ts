import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeCertificate = {
  CertificateManagerDescribeCertificate: "CertificateManager.DescribeCertificate",
} as const;
export type XAmzTargetDescribeCertificate =
  | (typeof XAmzTargetDescribeCertificate)[keyof typeof XAmzTargetDescribeCertificate]
  | (string & {});

export const xAmzTargetDescribeCertificateSchema: EnumSchema<XAmzTargetDescribeCertificate> =
  s.enumOf<XAmzTargetDescribeCertificate>(XAmzTargetDescribeCertificate);
