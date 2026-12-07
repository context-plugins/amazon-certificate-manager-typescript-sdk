import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The validation method for this configuration. Valid values: DNS – Validation using a CNAME record
 * added to your DNS configuration. EMAIL – Validation using an approval email sent to domain
 * contacts. HTTP – Validation using an HTTP resource placed on your web server.
 */
export const ValidationMethodValidationConfiguration = {
  Email: "EMAIL",
  Dns: "DNS",
  Http: "HTTP",
} as const;
export type ValidationMethodValidationConfiguration =
  | (typeof ValidationMethodValidationConfiguration)[keyof typeof ValidationMethodValidationConfiguration]
  | (string & {});

export const validationMethodValidationConfigurationSchema: EnumSchema<ValidationMethodValidationConfiguration> =
  s.enumOf<ValidationMethodValidationConfiguration>(ValidationMethodValidationConfiguration);
