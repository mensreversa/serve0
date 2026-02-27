# Interface: CertificateManager

Defined in: [packages/core/src/acme/tls.ts:15](https://github.com/mensreversa/serve0/blob/7f4cb9d9f3e23f97b58819d743aecf666ed21dd5/packages/core/src/acme/tls.ts#L15)

## Methods

### isCertificateValid()

> **isCertificateValid**(`cert`): `boolean`

Defined in: [packages/core/src/acme/tls.ts:18](https://github.com/mensreversa/serve0/blob/7f4cb9d9f3e23f97b58819d743aecf666ed21dd5/packages/core/src/acme/tls.ts#L18)

#### Parameters

##### cert

`Certificate`

#### Returns

`boolean`

---

### loadCertificate()

> **loadCertificate**(`domain`): `Certificate` \| `null`

Defined in: [packages/core/src/acme/tls.ts:17](https://github.com/mensreversa/serve0/blob/7f4cb9d9f3e23f97b58819d743aecf666ed21dd5/packages/core/src/acme/tls.ts#L17)

#### Parameters

##### domain

`string`

#### Returns

`Certificate` \| `null`

---

### saveCertificate()

> **saveCertificate**(`domain`, `cert`): `void`

Defined in: [packages/core/src/acme/tls.ts:16](https://github.com/mensreversa/serve0/blob/7f4cb9d9f3e23f97b58819d743aecf666ed21dd5/packages/core/src/acme/tls.ts#L16)

#### Parameters

##### domain

`string`

##### cert

`Certificate`

#### Returns

`void`
