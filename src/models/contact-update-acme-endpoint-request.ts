import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated contact requirement. */
export const ContactUpdateAcmeEndpointRequest = {
  Required: "REQUIRED",
  NotRequired: "NOT_REQUIRED",
} as const;
export type ContactUpdateAcmeEndpointRequest =
  | (typeof ContactUpdateAcmeEndpointRequest)[keyof typeof ContactUpdateAcmeEndpointRequest]
  | (string & {});

export const contactUpdateAcmeEndpointRequestSchema: EnumSchema<ContactUpdateAcmeEndpointRequest> =
  s.enumOf<ContactUpdateAcmeEndpointRequest>(ContactUpdateAcmeEndpointRequest);
