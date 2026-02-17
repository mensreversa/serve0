# Interface: ProxyPlugin

Defined in: [packages/core/src/types.ts:33](https://github.com/mensreversa/serve0/blob/1867820dd280eda070155bcde3722971451de7e8/packages/core/src/types.ts#L33)

## Properties

### name

> **name**: `string`

Defined in: [packages/core/src/types.ts:34](https://github.com/mensreversa/serve0/blob/1867820dd280eda070155bcde3722971451de7e8/packages/core/src/types.ts#L34)

## Methods

### onRequest()?

> `optional` **onRequest**(`req`, `ctx`): `Promise`\<`void` \| `ServerResponse`\<`IncomingMessage`\>\>

Defined in: [packages/core/src/types.ts:36](https://github.com/mensreversa/serve0/blob/1867820dd280eda070155bcde3722971451de7e8/packages/core/src/types.ts#L36)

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

Defined in: [packages/core/src/types.ts:35](https://github.com/mensreversa/serve0/blob/1867820dd280eda070155bcde3722971451de7e8/packages/core/src/types.ts#L35)

#### Parameters

##### ctx

[`ProxyContext`](ProxyContext.md)

#### Returns

`void` \| `Promise`\<`void`\>
