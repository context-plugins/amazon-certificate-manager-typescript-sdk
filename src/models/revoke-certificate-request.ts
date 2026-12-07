import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  revocationReasonRevokeCertificateRequestSchema,
  type RevocationReasonRevokeCertificateRequest,
} from "./revocation-reason-revoke-certificate-request.js";

export type RevokeCertificateRequest = {
  /**
   * The Amazon Resource Name (ARN) of the public or private certificate that will be revoked. The
   * ARN must have the following form:
   * arn:aws:acm:region:account:certificate/12345678-1234-1234-1234-123456789012
   */
  certificateArn: string;
  /** Specifies why you revoked the certificate. */
  revocationReason: RevocationReasonRevokeCertificateRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revokeCertificateRequestSchema: Schema<RevokeCertificateRequest> =
  s.object<RevokeCertificateRequest>(
    {
      certificateArn: s.string(),
      revocationReason: revocationReasonRevokeCertificateRequestSchema,
      _keysMap: {
        certificateArn: "CertificateArn",
        revocationReason: "RevocationReason",
      },
    },
    { additionalProperties: s.json() },
  );
