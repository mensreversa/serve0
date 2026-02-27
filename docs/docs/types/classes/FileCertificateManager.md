# Class: FileCertificateManager

Defined in: [packages/core/src/acme/tls.ts:21](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/tls.ts#L21)

## Implements

- [`CertificateManager`](../interfaces/CertificateManager.md)

## Constructors

### Constructor

> **new FileCertificateManager**(`certDir`, `logger`): `FileCertificateManager`

Defined in: [packages/core/src/acme/tls.ts:25](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/tls.ts#L25)

#### Parameters

##### certDir

`string`

##### logger

[`Logger`](../interfaces/Logger.md)

#### Returns

`FileCertificateManager`

## Methods

### isCertificateValid()

> **isCertificateValid**(`cert`): `boolean`

Defined in: [packages/core/src/acme/tls.ts:63](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/tls.ts#L63)

#### Parameters

##### cert

`Certificate`

#### Returns

`boolean`

#### Implementation of

[`CertificateManager`](../interfaces/CertificateManager.md).[`isCertificateValid`](../interfaces/CertificateManager.md#iscertificatevalid)

---

### loadCertificate()

> **loadCertificate**(`domain`): `Certificate` \| `null`

Defined in: [packages/core/src/acme/tls.ts:44](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/tls.ts#L44)

#### Parameters

##### domain

`string`

#### Returns

`Certificate` \| `null`

#### Implementation of

[`CertificateManager`](../interfaces/CertificateManager.md).[`loadCertificate`](../interfaces/CertificateManager.md#loadcertificate)

---

### saveCertificate()

> **saveCertificate**(`domain`, `cert`): `void`

Defined in: [packages/core/src/acme/tls.ts:34](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/tls.ts#L34)

#### Parameters

##### domain

`string`

##### cert

`Certificate`

#### Returns

`void`

#### Implementation of

[`CertificateManager`](../interfaces/CertificateManager.md).[`saveCertificate`](../interfaces/CertificateManager.md#savecertificate)
