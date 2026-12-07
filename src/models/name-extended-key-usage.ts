import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of an Extended Key Usage value. */
export const NameExtendedKeyUsage = {
  TlsWebServerAuthentication: "TLS_WEB_SERVER_AUTHENTICATION",
  TlsWebClientAuthentication: "TLS_WEB_CLIENT_AUTHENTICATION",
  CodeSigning: "CODE_SIGNING",
  EmailProtection: "EMAIL_PROTECTION",
  TimeStamping: "TIME_STAMPING",
  OcspSigning: "OCSP_SIGNING",
  IpsecEndSystem: "IPSEC_END_SYSTEM",
  IpsecTunnel: "IPSEC_TUNNEL",
  IpsecUser: "IPSEC_USER",
  Any: "ANY",
  None: "NONE",
  Custom: "CUSTOM",
} as const;
export type NameExtendedKeyUsage =
  | (typeof NameExtendedKeyUsage)[keyof typeof NameExtendedKeyUsage]
  | (string & {});

export const nameExtendedKeyUsageSchema: EnumSchema<NameExtendedKeyUsage> =
  s.enumOf<NameExtendedKeyUsage>(NameExtendedKeyUsage);
