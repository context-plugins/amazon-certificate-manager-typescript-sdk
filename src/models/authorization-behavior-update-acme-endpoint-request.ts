import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated authorization behavior. */
export const AuthorizationBehaviorUpdateAcmeEndpointRequest = {
  PreApproved: "PRE_APPROVED",
} as const;
export type AuthorizationBehaviorUpdateAcmeEndpointRequest =
  | (typeof AuthorizationBehaviorUpdateAcmeEndpointRequest)[keyof typeof AuthorizationBehaviorUpdateAcmeEndpointRequest]
  | (string & {});

export const authorizationBehaviorUpdateAcmeEndpointRequestSchema: EnumSchema<AuthorizationBehaviorUpdateAcmeEndpointRequest> =
  s.enumOf<AuthorizationBehaviorUpdateAcmeEndpointRequest>(AuthorizationBehaviorUpdateAcmeEndpointRequest);
