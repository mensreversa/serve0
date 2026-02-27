# Interface: SiteConfig

Defined in: packages/core/src/types.ts:43

## Properties

### domain

> **domain**: `string`

Defined in: packages/core/src/types.ts:44

***

### middleware?

> `optional` **middleware**: [`Middleware`](../type-aliases/Middleware.md)[]

Defined in: packages/core/src/types.ts:47

***

### route()

> **route**: (`req`) => `string` \| `Promise`\<`string`\>

Defined in: packages/core/src/types.ts:46

#### Parameters

##### req

`IncomingMessage`

#### Returns

`string` \| `Promise`\<`string`\>

***

### tls?

> `optional` **tls**: [`TlsConfig`](TlsConfig.md)

Defined in: packages/core/src/types.ts:45

***

### websocket?

> `optional` **websocket**: `object`

Defined in: packages/core/src/types.ts:48

#### config?

> `optional` **config**: [`WebSocketConfig`](WebSocketConfig.md)

#### handler?

> `optional` **handler**: [`WebSocketHandler`](WebSocketHandler.md)
