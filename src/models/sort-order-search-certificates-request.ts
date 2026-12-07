import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the order of sorted results. Valid values are ASCENDING or DESCENDING. */
export const SortOrderSearchCertificatesRequest = {
  Ascending: "ASCENDING",
  Descending: "DESCENDING",
} as const;
export type SortOrderSearchCertificatesRequest =
  | (typeof SortOrderSearchCertificatesRequest)[keyof typeof SortOrderSearchCertificatesRequest]
  | (string & {});

export const sortOrderSearchCertificatesRequestSchema: EnumSchema<SortOrderSearchCertificatesRequest> =
  s.enumOf<SortOrderSearchCertificatesRequest>(SortOrderSearchCertificatesRequest);
