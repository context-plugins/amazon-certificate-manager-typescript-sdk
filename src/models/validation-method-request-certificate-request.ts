import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method you want to use if you are requesting a public certificate to validate that you own or
 * control domain. You can validate with DNS or validate with email. We recommend that you use DNS
 * validation.
 */
export const ValidationMethodRequestCertificateRequest = {
  Email: "EMAIL",
  Dns: "DNS",
  Http: "HTTP",
} as const;
export type ValidationMethodRequestCertificateRequest =
  | (typeof ValidationMethodRequestCertificateRequest)[keyof typeof ValidationMethodRequestCertificateRequest]
  | (string & {});

export const validationMethodRequestCertificateRequestSchema: EnumSchema<ValidationMethodRequestCertificateRequest> =
  s.enumOf<ValidationMethodRequestCertificateRequest>(ValidationMethodRequestCertificateRequest);
