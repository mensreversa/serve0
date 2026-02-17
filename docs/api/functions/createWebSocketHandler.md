# Function: createWebSocketHandler()

> **createWebSocketHandler**(`handler`): (`req`, `socket`, `head`) => `Promise`\<`void`\>

Defined in: [packages/core/src/servers/websocket.ts:162](https://github.com/mensreversa/serve0/blob/1867820dd280eda070155bcde3722971451de7e8/packages/core/src/servers/websocket.ts#L162)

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
