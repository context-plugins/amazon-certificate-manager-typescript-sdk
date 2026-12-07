import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by certificate key pair origin. */
export const CertificateKeyPairOriginAcmCertificateMetadataFilter = {
  AwsManaged: "AWS_MANAGED",
  Acme: "ACME",
  CustomerProvided: "CUSTOMER_PROVIDED",
} as const;
export type CertificateKeyPairOriginAcmCertificateMetadataFilter =
  | (typeof CertificateKeyPairOriginAcmCertificateMetadataFilter)[keyof typeof CertificateKeyPairOriginAcmCertificateMetadataFilter]
  | (string & {});

export const certificateKeyPairOriginAcmCertificateMetadataFilterSchema: EnumSchema<CertificateKeyPairOriginAcmCertificateMetadataFilter> =
  s.enumOf<CertificateKeyPairOriginAcmCertificateMetadataFilter>(
    CertificateKeyPairOriginAcmCertificateMetadataFilter,
  );
