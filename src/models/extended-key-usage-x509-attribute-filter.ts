import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by extended key usage. */
export const ExtendedKeyUsageX509AttributeFilter = {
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
export type ExtendedKeyUsageX509AttributeFilter =
  | (typeof ExtendedKeyUsageX509AttributeFilter)[keyof typeof ExtendedKeyUsageX509AttributeFilter]
  | (string & {});

export const extendedKeyUsageX509AttributeFilterSchema: EnumSchema<ExtendedKeyUsageX509AttributeFilter> =
  s.enumOf<ExtendedKeyUsageX509AttributeFilter>(ExtendedKeyUsageX509AttributeFilter);
