import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateKeyPairOriginAcmCertificateMetadataFilterSchema,
  type CertificateKeyPairOriginAcmCertificateMetadataFilter,
} from "./certificate-key-pair-origin-acm-certificate-metadata-filter.js";
import {
  exportOptionAcmCertificateMetadataFilterSchema,
  type ExportOptionAcmCertificateMetadataFilter,
} from "./export-option-acm-certificate-metadata-filter.js";
import {
  managedByAcmCertificateMetadataFilterSchema,
  type ManagedByAcmCertificateMetadataFilter,
} from "./managed-by-acm-certificate-metadata-filter.js";
import {
  renewalStatusAcmCertificateMetadataFilterSchema,
  type RenewalStatusAcmCertificateMetadataFilter,
} from "./renewal-status-acm-certificate-metadata-filter.js";
import {
  statusAcmCertificateMetadataFilterSchema,
  type StatusAcmCertificateMetadataFilter,
} from "./status-acm-certificate-metadata-filter.js";
import {
  typeAcmCertificateMetadataFilterSchema,
  type TypeAcmCertificateMetadataFilter,
} from "./type-acm-certificate-metadata-filter.js";
import {
  validationMethodAcmCertificateMetadataFilterSchema,
  type ValidationMethodAcmCertificateMetadataFilter,
} from "./validation-method-acm-certificate-metadata-filter.js";

/** Exactly one member is set. */
export type AcmCertificateMetadataFilter = {
  /** Filter by certificate status. */
  status?: StatusAcmCertificateMetadataFilter;
  /** Filter by certificate renewal status. */
  renewalStatus?: RenewalStatusAcmCertificateMetadataFilter;
  /** Filter by certificate type. */
  type?: TypeAcmCertificateMetadataFilter;
  /** Filter by whether the certificate is in use. */
  inUse?: boolean;
  /** Filter by whether the certificate has been exported. */
  exported?: boolean;
  /** Filter by certificate export option. */
  exportOption?: ExportOptionAcmCertificateMetadataFilter;
  /** Filter by the entity that manages the certificate. */
  managedBy?: ManagedByAcmCertificateMetadataFilter;
  /** Filter by validation method. */
  validationMethod?: ValidationMethodAcmCertificateMetadataFilter;
  /** Filter by certificate key pair origin. */
  certificateKeyPairOrigin?: CertificateKeyPairOriginAcmCertificateMetadataFilter;
  /** Filter by ACME endpoint ARN. */
  acmeEndpointArn?: string;
  /** Filter by ACME account identifier. */
  acmeAccountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acmCertificateMetadataFilterSchema: Schema<AcmCertificateMetadataFilter> =
  s.object<AcmCertificateMetadataFilter>(
    {
      status: s.optional(s.lazy(() => statusAcmCertificateMetadataFilterSchema)),
      renewalStatus: s.optional(s.lazy(() => renewalStatusAcmCertificateMetadataFilterSchema)),
      type: s.optional(s.lazy(() => typeAcmCertificateMetadataFilterSchema)),
      inUse: s.optional(s.boolean()),
      exported: s.optional(s.boolean()),
      exportOption: s.optional(s.lazy(() => exportOptionAcmCertificateMetadataFilterSchema)),
      managedBy: s.optional(s.lazy(() => managedByAcmCertificateMetadataFilterSchema)),
      validationMethod: s.optional(s.lazy(() => validationMethodAcmCertificateMetadataFilterSchema)),
      certificateKeyPairOrigin: s.optional(
        s.lazy(() => certificateKeyPairOriginAcmCertificateMetadataFilterSchema),
      ),
      acmeEndpointArn: s.optional(s.string()),
      acmeAccountId: s.optional(s.string()),
      _keysMap: {
        status: "Status",
        renewalStatus: "RenewalStatus",
        type: "Type",
        inUse: "InUse",
        exported: "Exported",
        exportOption: "ExportOption",
        managedBy: "ManagedBy",
        validationMethod: "ValidationMethod",
        certificateKeyPairOrigin: "CertificateKeyPairOrigin",
        acmeEndpointArn: "AcmeEndpointArn",
        acmeAccountId: "AcmeAccountId",
      },
    },
    { additionalProperties: s.json() },
  );
