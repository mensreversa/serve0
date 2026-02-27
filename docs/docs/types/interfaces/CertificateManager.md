# Interface: CertificateManager

Defined in: [packages/core/src/acme/tls.ts:15](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/tls.ts#L15)

## Methods

### isCertificateValid()

> **isCertificateValid**(`cert`): `boolean`

Defined in: [packages/core/src/acme/tls.ts:18](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/tls.ts#L18)

#### Parameters

##### cert

`Certificate`

#### Returns

`boolean`

---

### loadCertificate()

> **loadCertificate**(`domain`): `Certificate` \| `null`

Defined in: [packages/core/src/acme/tls.ts:17](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/tls.ts#L17)

#### Parameters

##### domain

`string`

#### Returns

`Certificate` \| `null`

---

### saveCertificate()

> **saveCertificate**(`domain`, `cert`): `void`

Defined in: [packages/core/src/acme/tls.ts:16](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/tls.ts#L16)

#### Parameters

##### domain

`string`

##### cert

`Certificate`

#### Returns

`void`
