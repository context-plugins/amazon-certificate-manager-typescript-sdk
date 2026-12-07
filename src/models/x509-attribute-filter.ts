import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  extendedKeyUsageX509AttributeFilterSchema,
  type ExtendedKeyUsageX509AttributeFilter,
} from "./extended-key-usage-x509-attribute-filter.js";
import {
  keyAlgorithmX509AttributeFilterSchema,
  type KeyAlgorithmX509AttributeFilter,
} from "./key-algorithm-x509-attribute-filter.js";
import {
  keyUsageX509AttributeFilterSchema,
  type KeyUsageX509AttributeFilter,
} from "./key-usage-x509-attribute-filter.js";
import {
  subjectAlternativeNameFilterSchema,
  type SubjectAlternativeNameFilter,
} from "./subject-alternative-name-filter.js";
import { subjectFilterSchema, type SubjectFilter } from "./subject-filter.js";
import { timestampRangeSchema, type TimestampRange } from "./timestamp-range.js";

/** Exactly one member is set. */
export type X509AttributeFilter = {
  /** Exactly one member is set. */
  subject?: SubjectFilter;
  /** Exactly one member is set. */
  subjectAlternativeName?: SubjectAlternativeNameFilter;
  /** Filter by extended key usage. */
  extendedKeyUsage?: ExtendedKeyUsageX509AttributeFilter;
  /** Filter by key usage. */
  keyUsage?: KeyUsageX509AttributeFilter;
  /** Filter by key algorithm. */
  keyAlgorithm?: KeyAlgorithmX509AttributeFilter;
  /** Filter by serial number. */
  serialNumber?: string;
  notAfter?: TimestampRange;
  notBefore?: TimestampRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const x509AttributeFilterSchema: Schema<X509AttributeFilter> = s.object<X509AttributeFilter>(
  {
    subject: s.optional(s.lazy(() => subjectFilterSchema)),
    subjectAlternativeName: s.optional(s.lazy(() => subjectAlternativeNameFilterSchema)),
    extendedKeyUsage: s.optional(s.lazy(() => extendedKeyUsageX509AttributeFilterSchema)),
    keyUsage: s.optional(s.lazy(() => keyUsageX509AttributeFilterSchema)),
    keyAlgorithm: s.optional(s.lazy(() => keyAlgorithmX509AttributeFilterSchema)),
    serialNumber: s.optional(s.string()),
    notAfter: s.optional(s.lazy(() => timestampRangeSchema)),
    notBefore: s.optional(s.lazy(() => timestampRangeSchema)),
    _keysMap: {
      subject: "Subject",
      subjectAlternativeName: "SubjectAlternativeName",
      extendedKeyUsage: "ExtendedKeyUsage",
      keyUsage: "KeyUsage",
      keyAlgorithm: "KeyAlgorithm",
      serialNumber: "SerialNumber",
      notAfter: "NotAfter",
      notBefore: "NotBefore",
    },
  },
  { additionalProperties: s.json() },
);
