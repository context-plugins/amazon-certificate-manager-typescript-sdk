import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by key algorithm. */
export const KeyAlgorithmX509AttributeFilter = {
  Rsa1024: "RSA_1024",
  Rsa2048: "RSA_2048",
  Rsa3072: "RSA_3072",
  Rsa4096: "RSA_4096",
  EcPrime256V1: "EC_prime256v1",
  EcSecp384R1: "EC_secp384r1",
  EcSecp521R1: "EC_secp521r1",
} as const;
export type KeyAlgorithmX509AttributeFilter =
  | (typeof KeyAlgorithmX509AttributeFilter)[keyof typeof KeyAlgorithmX509AttributeFilter]
  | (string & {});

export const keyAlgorithmX509AttributeFilterSchema: EnumSchema<KeyAlgorithmX509AttributeFilter> =
  s.enumOf<KeyAlgorithmX509AttributeFilter>(KeyAlgorithmX509AttributeFilter);
