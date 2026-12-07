import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies why you revoked the certificate. */
export const RevocationReasonRevokeCertificateRequest = {
  Unspecified: "UNSPECIFIED",
  KeyCompromise: "KEY_COMPROMISE",
  CaCompromise: "CA_COMPROMISE",
  AffiliationChanged: "AFFILIATION_CHANGED",
  Superceded: "SUPERCEDED",
  Superseded: "SUPERSEDED",
  CessationOfOperation: "CESSATION_OF_OPERATION",
  CertificateHold: "CERTIFICATE_HOLD",
  RemoveFromCrl: "REMOVE_FROM_CRL",
  PrivilegeWithdrawn: "PRIVILEGE_WITHDRAWN",
  AaCompromise: "A_A_COMPROMISE",
} as const;
export type RevocationReasonRevokeCertificateRequest =
  | (typeof RevocationReasonRevokeCertificateRequest)[keyof typeof RevocationReasonRevokeCertificateRequest]
  | (string & {});

export const revocationReasonRevokeCertificateRequestSchema: EnumSchema<RevocationReasonRevokeCertificateRequest> =
  s.enumOf<RevocationReasonRevokeCertificateRequest>(RevocationReasonRevokeCertificateRequest);
