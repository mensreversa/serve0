# Class: Serve0

Defined in: [packages/core/src/serve0.ts:18](https://github.com/mensreversa/serve0/blob/1867820dd280eda070155bcde3722971451de7e8/packages/core/src/serve0.ts#L18)

## Constructors

### Constructor

> **new Serve0**(): `Serve0`

#### Returns

`Serve0`

## Methods

### handle()

> **handle**(`domain`, `config`): `this`

Defined in: [packages/core/src/serve0.ts:25](https://github.com/mensreversa/serve0/blob/1867820dd280eda070155bcde3722971451de7e8/packages/core/src/serve0.ts#L25)

#### Parameters

##### domain

`string`

##### config

`Omit`\<[`SiteConfig`](../interfaces/SiteConfig.md), `"domain"`\>

#### Returns

`this`

***

### plugin()

> **plugin**(`plugin`): `this`

Defined in: [packages/core/src/serve0.ts:30](https://github.com/mensreversa/serve0/blob/1867820dd280eda070155bcde3722971451de7e8/packages/core/src/serve0.ts#L30)

#### Parameters

##### plugin

[`ProxyPlugin`](../interfaces/ProxyPlugin.md)

#### Returns

`this`

***

### serve()

> **serve**(`port`, `options?`): `Promise`\<\{ `handleRequest`: (`req`, `res`) => `Promise`\<`void`\>; `handleUpgrade`: (`req`, `socket`, `head`) => `Promise`\<`void`\>; `stop`: () => `Promise`\<`void`\>; \}\>

Defined in: [packages/core/src/serve0.ts:35](https://github.com/mensreversa/serve0/blob/1867820dd280eda070155bcde3722971451de7e8/packages/core/src/serve0.ts#L35)

#### Parameters

##### port

`number`

##### options?

[`ServeOptions`](../interfaces/ServeOptions.md)

#### Returns

`Promise`\<\{ `handleRequest`: (`req`, `res`) => `Promise`\<`void`\>; `handleUpgrade`: (`req`, `socket`, `head`) => `Promise`\<`void`\>; `stop`: () => `Promise`\<`void`\>; \}\>
