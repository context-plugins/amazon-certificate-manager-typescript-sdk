import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExtendedKeyUsageTlswebserverauthentication = {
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
export type ExtendedKeyUsageTlswebserverauthentication =
  | (typeof ExtendedKeyUsageTlswebserverauthentication)[keyof typeof ExtendedKeyUsageTlswebserverauthentication]
  | (string & {});

export const extendedKeyUsageTlswebserverauthenticationSchema: EnumSchema<ExtendedKeyUsageTlswebserverauthentication> =
  s.enumOf<ExtendedKeyUsageTlswebserverauthentication>(ExtendedKeyUsageTlswebserverauthentication);
