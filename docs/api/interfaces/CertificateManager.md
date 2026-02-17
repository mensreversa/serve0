# Interface: CertificateManager

Defined in: [packages/core/src/acme/tls.ts:14](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/tls.ts#L14)

## Methods

### isCertificateValid()

> **isCertificateValid**(`cert`): `boolean`

Defined in: [packages/core/src/acme/tls.ts:17](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/tls.ts#L17)

#### Parameters

##### cert

`Certificate`

#### Returns

`boolean`

***

### loadCertificate()

> **loadCertificate**(`domain`): `Certificate` \| `null`

Defined in: [packages/core/src/acme/tls.ts:16](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/tls.ts#L16)

#### Parameters

##### domain

`string`

#### Returns

`Certificate` \| `null`

***

### saveCertificate()

> **saveCertificate**(`domain`, `cert`): `void`

Defined in: [packages/core/src/acme/tls.ts:15](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/tls.ts#L15)

#### Parameters

##### domain

`string`

##### cert

`Certificate`

#### Returns

`void`
