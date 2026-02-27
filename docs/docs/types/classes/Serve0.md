# Class: Serve0

Defined in: [packages/core/src/serve0.ts:18](https://github.com/mensreversa/serve0/blob/d5c2e52f985b420a459ee24f7e388ef73861e0b3/packages/core/src/serve0.ts#L18)

## Constructors

### Constructor

> **new Serve0**(): `Serve0`

#### Returns

`Serve0`

## Methods

### handle()

> **handle**(`domain`, `config`): `this`

Defined in: [packages/core/src/serve0.ts:24](https://github.com/mensreversa/serve0/blob/d5c2e52f985b420a459ee24f7e388ef73861e0b3/packages/core/src/serve0.ts#L24)

#### Parameters

##### domain

`string`

##### config

`Omit`\<[`SiteConfig`](../interfaces/SiteConfig.md), `"domain"`\>

#### Returns

`this`

---

### plugin()

> **plugin**(`plugin`): `this`

Defined in: [packages/core/src/serve0.ts:29](https://github.com/mensreversa/serve0/blob/d5c2e52f985b420a459ee24f7e388ef73861e0b3/packages/core/src/serve0.ts#L29)

#### Parameters

##### plugin

[`ProxyPlugin`](../interfaces/ProxyPlugin.md)

#### Returns

`this`

---

### serve()

> **serve**(`port`, `options?`): `Promise`\<\{ `handleRequest`: (`req`, `res`) => `Promise`\<`void`\>; `handleUpgrade`: (`req`, `socket`, `head`) => `Promise`\<`void`\>; `stop`: () => `Promise`\<`void`\>; \}\>

Defined in: [packages/core/src/serve0.ts:34](https://github.com/mensreversa/serve0/blob/d5c2e52f985b420a459ee24f7e388ef73861e0b3/packages/core/src/serve0.ts#L34)

#### Parameters

##### port

`number`

##### options?

[`ServeOptions`](../interfaces/ServeOptions.md)

#### Returns

`Promise`\<\{ `handleRequest`: (`req`, `res`) => `Promise`\<`void`\>; `handleUpgrade`: (`req`, `socket`, `head`) => `Promise`\<`void`\>; `stop`: () => `Promise`\<`void`\>; \}\>
