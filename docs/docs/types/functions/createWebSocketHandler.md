# Function: createWebSocketHandler()

> **createWebSocketHandler**(`handler`): (`req`, `socket`, `head`) => `Promise`\<`void`\>

Defined in: packages/core/src/servers/websocket.ts:152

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
