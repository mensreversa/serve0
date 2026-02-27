# Function: createWebSocketHandler()

> **createWebSocketHandler**(`handler`): (`req`, `socket`, `head`) => `Promise`\<`void`\>

Defined in: [packages/core/src/servers/websocket.ts:151](https://github.com/mensreversa/serve0/blob/7f4cb9d9f3e23f97b58819d743aecf666ed21dd5/packages/core/src/servers/websocket.ts#L151)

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
