import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authorizationBehaviorUpdateAcmeEndpointRequestSchema,
  type AuthorizationBehaviorUpdateAcmeEndpointRequest,
} from "./authorization-behavior-update-acme-endpoint-request.js";
import { certificateAuthoritySchema, type CertificateAuthority } from "./certificate-authority.js";
import {
  contactUpdateAcmeEndpointRequestSchema,
  type ContactUpdateAcmeEndpointRequest,
} from "./contact-update-acme-endpoint-request.js";

export type UpdateAcmeEndpointRequest = {
  /** The Amazon Resource Name (ARN) of the ACME endpoint to update. */
  acmeEndpointArn: string;
  /** The updated authorization behavior. */
  authorizationBehavior?: AuthorizationBehaviorUpdateAcmeEndpointRequest;
  /** The updated contact requirement. */
  contact?: ContactUpdateAcmeEndpointRequest;
  /** Exactly one member is set. */
  certificateAuthority?: CertificateAuthority;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAcmeEndpointRequestSchema: Schema<UpdateAcmeEndpointRequest> =
  s.object<UpdateAcmeEndpointRequest>(
    {
      acmeEndpointArn: s.string(),
      authorizationBehavior: s.optional(s.lazy(() => authorizationBehaviorUpdateAcmeEndpointRequestSchema)),
      contact: s.optional(s.lazy(() => contactUpdateAcmeEndpointRequestSchema)),
      certificateAuthority: s.optional(s.lazy(() => certificateAuthoritySchema)),
      _keysMap: {
        acmeEndpointArn: "AcmeEndpointArn",
        authorizationBehavior: "AuthorizationBehavior",
        contact: "Contact",
        certificateAuthority: "CertificateAuthority",
      },
    },
    { additionalProperties: s.json() },
  );
