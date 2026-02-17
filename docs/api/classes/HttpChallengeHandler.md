# Class: HttpChallengeHandler

Defined in: [packages/core/src/acme/http.ts:15](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/http.ts#L15)

## Constructors

### Constructor

> **new HttpChallengeHandler**(`config`, `logger`): `HttpChallengeHandler`

Defined in: [packages/core/src/acme/http.ts:20](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/http.ts#L20)

#### Parameters

##### config

`HttpChallengeConfig`

##### logger

[`Logger`](../interfaces/Logger.md)

#### Returns

`HttpChallengeHandler`

## Methods

### calculateThumbprint()

> **calculateThumbprint**(`accountKey`): `string`

Defined in: [packages/core/src/acme/http.ts:72](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/http.ts#L72)

Calculate account thumbprint

#### Parameters

##### accountKey

`string`

#### Returns

`string`

***

### createKeyAuthorization()

> **createKeyAuthorization**(`token`, `accountThumbprint`): `string`

Defined in: [packages/core/src/acme/http.ts:65](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/http.ts#L65)

Create key authorization for challenge

#### Parameters

##### token

`string`

##### accountThumbprint

`string`

#### Returns

`string`

***

### getChallenge()

> **getChallenge**(`token`): `string` \| `null`

Defined in: [packages/core/src/acme/http.ts:49](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/http.ts#L49)

Get challenge response

#### Parameters

##### token

`string`

#### Returns

`string` \| `null`

***

### storeChallenge()

> **storeChallenge**(`token`, `keyAuthorization`): `Promise`\<`void`\>

Defined in: [packages/core/src/acme/http.ts:32](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/acme/http.ts#L32)

Store challenge response for HTTP-01 validation

#### Parameters

##### token

`string`

##### keyAuthorization

`string`

#### Returns

`Promise`\<`void`\>
