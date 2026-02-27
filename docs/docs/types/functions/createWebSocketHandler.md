# Function: createWebSocketHandler()

> **createWebSocketHandler**(`handler`): (`req`, `socket`, `head`) => `Promise`\<`void`\>

Defined in: [packages/core/src/servers/websocket.ts:151](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/servers/websocket.ts#L151)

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
