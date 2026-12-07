<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 10 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-certificate-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getAccountConfiguration

- **Signature**: `getAccountConfiguration(request: Operations.GetAccountConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetAccountConfigurationError>`
- **Wire**: `POST /#GetAccountConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCertificateManagerError` with `kind: "api"`, an instance of `Operations.GetAccountConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAccountConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAccountConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAccountConfiguration` | `xAmzTargetGetAccountConfigurationSchema` | `src/models/xamz-target-get-account-configuration.ts` |

### getAcmeExternalAccountBindingCredentials

- **Signature**: `getAcmeExternalAccountBindingCredentials(request: Operations.GetAcmeExternalAccountBindingCredentialsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetAcmeExternalAccountBindingCredentialsError>`
- **Wire**: `POST /#GetAcmeExternalAccountBindingCredentials`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCertificateManagerError` with `kind: "api"`, an instance of `Operations.GetAcmeExternalAccountBindingCredentialsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAcmeExternalAccountBindingCredentialsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAcmeExternalAccountBindingCredentials` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAcmeExternalAccountBindingCredentials` | `xAmzTargetGetAcmeExternalAccountBindingCredentialsSchema` | `src/models/xamz-target-get-acme-external-account-binding-credentials.ts` |

### listCertificateDomainValidations

- **Signature**: `listCertificateDomainValidations(request: Operations.ListCertificateDomainValidationsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListCertificateDomainValidationsError>`
- **Wire**: `POST /#ListCertificateDomainValidations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCertificateManagerError` with `kind: "api"`, an instance of `Operations.ListCertificateDomainValidationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListCertificateDomainValidationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCertificateDomainValidations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCertificateDomainValidations` | `xAmzTargetListCertificateDomainValidationsSchema` | `src/models/xamz-target-list-certificate-domain-validations.ts` |

### putAccountConfiguration

- **Signature**: `putAccountConfiguration(request: Operations.PutAccountConfigurationRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutAccountConfigurationError>`
- **Wire**: `POST /#PutAccountConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCertificateManagerError` with `kind: "api"`, an instance of `Operations.PutAccountConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutAccountConfigurationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutAccountConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutAccountConfiguration` | `xAmzTargetPutAccountConfigurationSchema` | `src/models/xamz-target-put-account-configuration.ts` |

### renewCertificate

- **Signature**: `renewCertificate(request: Operations.RenewCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RenewCertificateError>`
- **Wire**: `POST /#RenewCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCertificateManagerError` with `kind: "api"`, an instance of `Operations.RenewCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RenewCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsCertificateManagerOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsCertificateManagerOperationsApi` | `xAmzTargetAwsCertificateManagerOperationsApiSchema` | `src/models/xamz-target-aws-certificate-manager-operations-api.ts` |

### requestCertificate2

- **Signature**: `requestCertificate2(request: Operations.RequestCertificate2Request, options?: RequestOptions): ApiPromise<undefined, Operations.RequestCertificate2Error>`
- **Wire**: `POST /#RequestCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCertificateManagerError` with `kind: "api"`, an instance of `Operations.RequestCertificate2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RequestCertificate2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRequestCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRequestCertificate` | `xAmzTargetRequestCertificateSchema` | `src/models/xamz-target-request-certificate.ts` |

### resendValidationEmail

- **Signature**: `resendValidationEmail(request: Operations.ResendValidationEmailRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ResendValidationEmailError>`
- **Wire**: `POST /#ResendValidationEmail`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCertificateManagerError` with `kind: "api"`, an instance of `Operations.ResendValidationEmailError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ResendValidationEmailRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetResendValidationEmail` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetResendValidationEmail` | `xAmzTargetResendValidationEmailSchema` | `src/models/xamz-target-resend-validation-email.ts` |

### tagResource

- **Signature**: `tagResource(request: Operations.TagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.TagResourceError>`
- **Wire**: `POST /#TagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCertificateManagerError` with `kind: "api"`, an instance of `Operations.TagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.TagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagResource` | `xAmzTargetTagResourceSchema` | `src/models/xamz-target-tag-resource.ts` |

### untagResource

- **Signature**: `untagResource(request: Operations.UntagResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UntagResourceError>`
- **Wire**: `POST /#UntagResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCertificateManagerError` with `kind: "api"`, an instance of `Operations.UntagResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UntagResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagResource` | `xAmzTargetUntagResourceSchema` | `src/models/xamz-target-untag-resource.ts` |

### updateCertificateOptions

- **Signature**: `updateCertificateOptions(request: Operations.UpdateCertificateOptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateCertificateOptionsError>`
- **Wire**: `POST /#UpdateCertificateOptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCertificateManagerError` with `kind: "api"`, an instance of `Operations.UpdateCertificateOptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateCertificateOptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateCertificateOptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateCertificateOptions` | `xAmzTargetUpdateCertificateOptionsSchema` | `src/models/xamz-target-update-certificate-options.ts` |

