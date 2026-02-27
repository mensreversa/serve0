# Interface: WebSocketConnection

Defined in: packages/core/src/servers/websocket.ts:15

## Properties

### readyState

> **readyState**: `number`

Defined in: packages/core/src/servers/websocket.ts:21

## Methods

### \_processFrameData()?

> `optional` **\_processFrameData**(`data`): `void`

Defined in: packages/core/src/servers/websocket.ts:22

#### Parameters

##### data

`Buffer`

#### Returns

`void`

***

### close()

> **close**(`code?`, `reason?`): `void`

Defined in: packages/core/src/servers/websocket.ts:17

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

Defined in: packages/core/src/servers/websocket.ts:18

##### Parameters

###### event

`"message"`

###### handler

(`data`) => `void`

##### Returns

`void`

#### Call Signature

> **on**(`event`, `handler`): `void`

Defined in: packages/core/src/servers/websocket.ts:19

##### Parameters

###### event

`"close"`

###### handler

(`code`, `reason`) => `void`

##### Returns

`void`

#### Call Signature

> **on**(`event`, `handler`): `void`

Defined in: packages/core/src/servers/websocket.ts:20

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

Defined in: packages/core/src/servers/websocket.ts:16

#### Parameters

##### data

`string` | `ArrayBuffer` | `Buffer`\<`ArrayBufferLike`\> | `ArrayBufferView`\<`ArrayBufferLike`\>

#### Returns

`void`
