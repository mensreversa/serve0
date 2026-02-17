# Function: createWebSocketHandler()

> **createWebSocketHandler**(`handler`): (`req`, `socket`, `head`) => `Promise`\<`void`\>

Defined in: [packages/core/src/servers/websocket.ts:162](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/servers/websocket.ts#L162)

Create a WebSocket server handler

## Parameters

### handler

[`WebSocketHandler`](../interfaces/WebSocketHandler.md)

## Returns

> (`req`, `socket`, `head`): `Promise`\<`void`\>

### Parameters

#### req

`IncomingMessage`

#### socket

`Socket`

#### head

`Buffer`

### Returns

`Promise`\<`void`\>
