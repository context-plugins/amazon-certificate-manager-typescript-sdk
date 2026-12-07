import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListTagsForCertificate = {
  CertificateManagerListTagsForCertificate: "CertificateManager.ListTagsForCertificate",
} as const;
export type XAmzTargetListTagsForCertificate =
  | (typeof XAmzTargetListTagsForCertificate)[keyof typeof XAmzTargetListTagsForCertificate]
  | (string & {});

export const xAmzTargetListTagsForCertificateSchema: EnumSchema<XAmzTargetListTagsForCertificate> =
  s.enumOf<XAmzTargetListTagsForCertificate>(XAmzTargetListTagsForCertificate);
