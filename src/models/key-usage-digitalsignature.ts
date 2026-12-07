import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KeyUsageDigitalsignature = {
  DigitalSignature: "DIGITAL_SIGNATURE",
  NonRepudiation: "NON_REPUDIATION",
  KeyEncipherment: "KEY_ENCIPHERMENT",
  DataEncipherment: "DATA_ENCIPHERMENT",
  KeyAgreement: "KEY_AGREEMENT",
  CertificateSigning: "CERTIFICATE_SIGNING",
  CrlSigning: "CRL_SIGNING",
  EncipherOnly: "ENCIPHER_ONLY",
  DecipherOnly: "DECIPHER_ONLY",
  Any: "ANY",
  Custom: "CUSTOM",
} as const;
export type KeyUsageDigitalsignature =
  | (typeof KeyUsageDigitalsignature)[keyof typeof KeyUsageDigitalsignature]
  | (string & {});

export const keyUsageDigitalsignatureSchema: EnumSchema<KeyUsageDigitalsignature> =
  s.enumOf<KeyUsageDigitalsignature>(KeyUsageDigitalsignature);
