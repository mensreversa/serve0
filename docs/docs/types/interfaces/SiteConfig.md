# Interface: SiteConfig

Defined in: [packages/core/src/types.ts:43](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/types.ts#L43)

## Properties

### domain

> **domain**: `string`

Defined in: [packages/core/src/types.ts:44](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/types.ts#L44)

---

### middleware?

> `optional` **middleware**: [`Middleware`](../type-aliases/Middleware.md)[]

Defined in: [packages/core/src/types.ts:47](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/types.ts#L47)

---

### route()

> **route**: (`req`) => `string` \| `Promise`\<`string`\>

Defined in: [packages/core/src/types.ts:46](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/types.ts#L46)

#### Parameters

##### req

`IncomingMessage`

#### Returns

`string` \| `Promise`\<`string`\>

---

### tls?

> `optional` **tls**: [`TlsConfig`](TlsConfig.md)

Defined in: [packages/core/src/types.ts:45](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/types.ts#L45)

---

### websocket?

> `optional` **websocket**: `object`

Defined in: [packages/core/src/types.ts:48](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/types.ts#L48)

#### config?

> `optional` **config**: [`WebSocketConfig`](WebSocketConfig.md)

#### handler?

> `optional` **handler**: [`WebSocketHandler`](WebSocketHandler.md)
