# Class: HttpChallengeHandler

Defined in: packages/core/src/acme/http.ts:15

## Constructors

### Constructor

> **new HttpChallengeHandler**(`config`, `logger`): `HttpChallengeHandler`

Defined in: packages/core/src/acme/http.ts:20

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

Defined in: packages/core/src/acme/http.ts:72

Calculate account thumbprint

#### Parameters

##### accountKey

`string`

#### Returns

`string`

***

### createKeyAuthorization()

> **createKeyAuthorization**(`token`, `accountThumbprint`): `string`

Defined in: packages/core/src/acme/http.ts:65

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

Defined in: packages/core/src/acme/http.ts:49

Get challenge response

#### Parameters

##### token

`string`

#### Returns

`string` \| `null`

***

### storeChallenge()

> **storeChallenge**(`token`, `keyAuthorization`): `Promise`\<`void`\>

Defined in: packages/core/src/acme/http.ts:32

Store challenge response for HTTP-01 validation

#### Parameters

##### token

`string`

##### keyAuthorization

`string`

#### Returns

`Promise`\<`void`\>
