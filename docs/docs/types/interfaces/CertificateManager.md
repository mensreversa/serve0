# Interface: CertificateManager

Defined in: [packages/core/src/acme/tls.ts:14](https://github.com/mensreversa/serve0/blob/7c628817bb1f94d3c35bc3a6d506b03f1e1bc482/packages/core/src/acme/tls.ts#L14)

## Methods

### isCertificateValid()

> **isCertificateValid**(`cert`): `boolean`

Defined in: [packages/core/src/acme/tls.ts:17](https://github.com/mensreversa/serve0/blob/7c628817bb1f94d3c35bc3a6d506b03f1e1bc482/packages/core/src/acme/tls.ts#L17)

#### Parameters

##### cert

`Certificate`

#### Returns

`boolean`

***

### loadCertificate()

> **loadCertificate**(`domain`): `Certificate` \| `null`

Defined in: [packages/core/src/acme/tls.ts:16](https://github.com/mensreversa/serve0/blob/7c628817bb1f94d3c35bc3a6d506b03f1e1bc482/packages/core/src/acme/tls.ts#L16)

#### Parameters

##### domain

`string`

#### Returns

`Certificate` \| `null`

***

### saveCertificate()

> **saveCertificate**(`domain`, `cert`): `void`

Defined in: [packages/core/src/acme/tls.ts:15](https://github.com/mensreversa/serve0/blob/7c628817bb1f94d3c35bc3a6d506b03f1e1bc482/packages/core/src/acme/tls.ts#L15)

#### Parameters

##### domain

`string`

##### cert

`Certificate`

#### Returns

`void`
