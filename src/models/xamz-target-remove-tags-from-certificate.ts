import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveTagsFromCertificate = {
  CertificateManagerRemoveTagsFromCertificate: "CertificateManager.RemoveTagsFromCertificate",
} as const;
export type XAmzTargetRemoveTagsFromCertificate =
  | (typeof XAmzTargetRemoveTagsFromCertificate)[keyof typeof XAmzTargetRemoveTagsFromCertificate]
  | (string & {});

export const xAmzTargetRemoveTagsFromCertificateSchema: EnumSchema<XAmzTargetRemoveTagsFromCertificate> =
  s.enumOf<XAmzTargetRemoveTagsFromCertificate>(XAmzTargetRemoveTagsFromCertificate);
