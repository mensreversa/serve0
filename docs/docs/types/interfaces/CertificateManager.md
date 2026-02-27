# Interface: CertificateManager

Defined in: packages/core/src/acme/tls.ts:15

## Methods

### isCertificateValid()

> **isCertificateValid**(`cert`): `boolean`

Defined in: packages/core/src/acme/tls.ts:18

#### Parameters

##### cert

`Certificate`

#### Returns

`boolean`

***

### loadCertificate()

> **loadCertificate**(`domain`): `Certificate` \| `null`

Defined in: packages/core/src/acme/tls.ts:17

#### Parameters

##### domain

`string`

#### Returns

`Certificate` \| `null`

***

### saveCertificate()

> **saveCertificate**(`domain`, `cert`): `void`

Defined in: packages/core/src/acme/tls.ts:16

#### Parameters

##### domain

`string`

##### cert

`Certificate`

#### Returns

`void`
