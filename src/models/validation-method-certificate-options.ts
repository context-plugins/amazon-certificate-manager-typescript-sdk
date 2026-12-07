import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The domain validation method for the certificate. To migrate from email to DNS validation,
 * specify DNS.
 */
export const ValidationMethodCertificateOptions = {
  Email: "EMAIL",
  Dns: "DNS",
  Http: "HTTP",
} as const;
export type ValidationMethodCertificateOptions =
  | (typeof ValidationMethodCertificateOptions)[keyof typeof ValidationMethodCertificateOptions]
  | (string & {});

export const validationMethodCertificateOptionsSchema: EnumSchema<ValidationMethodCertificateOptions> =
  s.enumOf<ValidationMethodCertificateOptions>(ValidationMethodCertificateOptions);
