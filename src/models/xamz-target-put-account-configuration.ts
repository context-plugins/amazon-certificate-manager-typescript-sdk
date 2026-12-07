import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAccountConfiguration = {
  CertificateManagerPutAccountConfiguration: "CertificateManager.PutAccountConfiguration",
} as const;
export type XAmzTargetPutAccountConfiguration =
  | (typeof XAmzTargetPutAccountConfiguration)[keyof typeof XAmzTargetPutAccountConfiguration]
  | (string & {});

export const xAmzTargetPutAccountConfigurationSchema: EnumSchema<XAmzTargetPutAccountConfiguration> =
  s.enumOf<XAmzTargetPutAccountConfiguration>(XAmzTargetPutAccountConfiguration);
