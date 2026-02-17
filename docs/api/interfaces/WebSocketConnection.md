# Interface: WebSocketConnection

Defined in: [packages/core/src/servers/websocket.ts:15](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/servers/websocket.ts#L15)

## Properties

### readyState

> **readyState**: `number`

Defined in: [packages/core/src/servers/websocket.ts:21](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/servers/websocket.ts#L21)

## Methods

### \_processFrameData()?

> `optional` **\_processFrameData**(`data`): `void`

Defined in: [packages/core/src/servers/websocket.ts:22](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/servers/websocket.ts#L22)

#### Parameters

##### data

`Buffer`

#### Returns

`void`

***

### close()

> **close**(`code?`, `reason?`): `void`

Defined in: [packages/core/src/servers/websocket.ts:17](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/servers/websocket.ts#L17)

#### Parameters

##### code?

`number`

##### reason?

`string`

#### Returns

`void`

***

### on()

#### Call Signature

> **on**(`event`, `handler`): `void`

Defined in: [packages/core/src/servers/websocket.ts:18](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/servers/websocket.ts#L18)

##### Parameters

###### event

`"message"`

###### handler

(`data`) => `void`

##### Returns

`void`

#### Call Signature

> **on**(`event`, `handler`): `void`

Defined in: [packages/core/src/servers/websocket.ts:19](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/servers/websocket.ts#L19)

##### Parameters

###### event

`"close"`

###### handler

(`code`, `reason`) => `void`

##### Returns

`void`

#### Call Signature

> **on**(`event`, `handler`): `void`

Defined in: [packages/core/src/servers/websocket.ts:20](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/servers/websocket.ts#L20)

##### Parameters

###### event

`"error"`

###### handler

(`error`) => `void`

##### Returns

`void`

***

### send()

> **send**(`data`): `void`

Defined in: [packages/core/src/servers/websocket.ts:16](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/servers/websocket.ts#L16)

#### Parameters

##### data

`string` | `ArrayBuffer` | `Buffer`\<`ArrayBufferLike`\> | `ArrayBufferView`\<`ArrayBufferLike`\>

#### Returns

`void`
