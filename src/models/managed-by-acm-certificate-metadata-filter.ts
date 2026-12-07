import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by the entity that manages the certificate. */
export const ManagedByAcmCertificateMetadataFilter = {
  Cloudfront: "CLOUDFRONT",
} as const;
export type ManagedByAcmCertificateMetadataFilter =
  | (typeof ManagedByAcmCertificateMetadataFilter)[keyof typeof ManagedByAcmCertificateMetadataFilter]
  | (string & {});

export const managedByAcmCertificateMetadataFilterSchema: EnumSchema<ManagedByAcmCertificateMetadataFilter> =
  s.enumOf<ManagedByAcmCertificateMetadataFilter>(ManagedByAcmCertificateMetadataFilter);
