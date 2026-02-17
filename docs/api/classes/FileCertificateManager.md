# Class: FileCertificateManager

Defined in: [packages/core/src/acme/tls.ts:20](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/tls.ts#L20)

## Implements

- [`CertificateManager`](../interfaces/CertificateManager.md)

## Constructors

### Constructor

> **new FileCertificateManager**(`certDir`, `logger`): `FileCertificateManager`

Defined in: [packages/core/src/acme/tls.ts:24](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/tls.ts#L24)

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

Defined in: [packages/core/src/acme/tls.ts:62](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/tls.ts#L62)

#### Parameters

##### cert

`Certificate`

#### Returns

`boolean`

#### Implementation of

[`CertificateManager`](../interfaces/CertificateManager.md).[`isCertificateValid`](../interfaces/CertificateManager.md#iscertificatevalid)

***

### loadCertificate()

> **loadCertificate**(`domain`): `Certificate` \| `null`

Defined in: [packages/core/src/acme/tls.ts:43](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/tls.ts#L43)

#### Parameters

##### domain

`string`

#### Returns

`Certificate` \| `null`

#### Implementation of

[`CertificateManager`](../interfaces/CertificateManager.md).[`loadCertificate`](../interfaces/CertificateManager.md#loadcertificate)

***

### saveCertificate()

> **saveCertificate**(`domain`, `cert`): `void`

Defined in: [packages/core/src/acme/tls.ts:33](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/tls.ts#L33)

#### Parameters

##### domain

`string`

##### cert

`Certificate`

#### Returns

`void`

#### Implementation of

[`CertificateManager`](../interfaces/CertificateManager.md).[`saveCertificate`](../interfaces/CertificateManager.md#savecertificate)
