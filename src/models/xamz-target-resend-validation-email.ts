import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetResendValidationEmail = {
  CertificateManagerResendValidationEmail: "CertificateManager.ResendValidationEmail",
} as const;
export type XAmzTargetResendValidationEmail =
  | (typeof XAmzTargetResendValidationEmail)[keyof typeof XAmzTargetResendValidationEmail]
  | (string & {});

export const xAmzTargetResendValidationEmailSchema: EnumSchema<XAmzTargetResendValidationEmail> =
  s.enumOf<XAmzTargetResendValidationEmail>(XAmzTargetResendValidationEmail);
