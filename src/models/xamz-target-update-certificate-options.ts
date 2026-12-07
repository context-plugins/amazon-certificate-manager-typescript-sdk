import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateCertificateOptions = {
  CertificateManagerUpdateCertificateOptions: "CertificateManager.UpdateCertificateOptions",
} as const;
export type XAmzTargetUpdateCertificateOptions =
  | (typeof XAmzTargetUpdateCertificateOptions)[keyof typeof XAmzTargetUpdateCertificateOptions]
  | (string & {});

export const xAmzTargetUpdateCertificateOptionsSchema: EnumSchema<XAmzTargetUpdateCertificateOptions> =
  s.enumOf<XAmzTargetUpdateCertificateOptions>(XAmzTargetUpdateCertificateOptions);
