import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether ACME clients must provide contact information during account registration. */
export const ContactCreateAcmeEndpointRequest = {
  Required: "REQUIRED",
  NotRequired: "NOT_REQUIRED",
} as const;
export type ContactCreateAcmeEndpointRequest =
  | (typeof ContactCreateAcmeEndpointRequest)[keyof typeof ContactCreateAcmeEndpointRequest]
  | (string & {});

export const contactCreateAcmeEndpointRequestSchema: EnumSchema<ContactCreateAcmeEndpointRequest> =
  s.enumOf<ContactCreateAcmeEndpointRequest>(ContactCreateAcmeEndpointRequest);
