import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CertificateKeyPairOriginListCertificatesRequest = {
  AwsManaged: "AWS_MANAGED",
  Acme: "ACME",
  CustomerProvided: "CUSTOMER_PROVIDED",
} as const;
export type CertificateKeyPairOriginListCertificatesRequest =
  | (typeof CertificateKeyPairOriginListCertificatesRequest)[keyof typeof CertificateKeyPairOriginListCertificatesRequest]
  | (string & {});

export const certificateKeyPairOriginListCertificatesRequestSchema: EnumSchema<CertificateKeyPairOriginListCertificatesRequest> =
  s.enumOf<CertificateKeyPairOriginListCertificatesRequest>(CertificateKeyPairOriginListCertificatesRequest);
