# Interface: ProxyPlugin

Defined in: packages/core/src/types.ts:33

## Properties

### name

> **name**: `string`

Defined in: packages/core/src/types.ts:34

## Methods

### onRequest()?

> `optional` **onRequest**(`req`, `ctx`): `Promise`\<`void` \| `ServerResponse`\<`IncomingMessage`\>\>

Defined in: packages/core/src/types.ts:36

#### Parameters

##### req

`IncomingMessage`

##### ctx

[`RequestContext`](RequestContext.md)

#### Returns

`Promise`\<`void` \| `ServerResponse`\<`IncomingMessage`\>\>

***

### setup()?

> `optional` **setup**(`ctx`): `void` \| `Promise`\<`void`\>

Defined in: packages/core/src/types.ts:35

#### Parameters

##### ctx

[`ProxyContext`](ProxyContext.md)

#### Returns

`void` \| `Promise`\<`void`\>
