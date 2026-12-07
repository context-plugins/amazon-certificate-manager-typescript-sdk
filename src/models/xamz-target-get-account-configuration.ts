import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetAccountConfiguration = {
  CertificateManagerGetAccountConfiguration: "CertificateManager.GetAccountConfiguration",
} as const;
export type XAmzTargetGetAccountConfiguration =
  | (typeof XAmzTargetGetAccountConfiguration)[keyof typeof XAmzTargetGetAccountConfiguration]
  | (string & {});

export const xAmzTargetGetAccountConfigurationSchema: EnumSchema<XAmzTargetGetAccountConfiguration> =
  s.enumOf<XAmzTargetGetAccountConfiguration>(XAmzTargetGetAccountConfiguration);
