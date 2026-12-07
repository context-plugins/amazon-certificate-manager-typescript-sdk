import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by key usage. */
export const KeyUsageX509AttributeFilter = {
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
export type KeyUsageX509AttributeFilter =
  | (typeof KeyUsageX509AttributeFilter)[keyof typeof KeyUsageX509AttributeFilter]
  | (string & {});

export const keyUsageX509AttributeFilterSchema: EnumSchema<KeyUsageX509AttributeFilter> =
  s.enumOf<KeyUsageX509AttributeFilter>(KeyUsageX509AttributeFilter);
