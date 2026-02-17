# Function: proxyWebSocket()

> **proxyWebSocket**(`req`, `socket`, `head`, `target`, `config?`): `Promise`\<`void`\>

Defined in: [packages/core/src/servers/websocket.ts:33](https://github.com/mensreversa/serve0/blob/dbfd693dc3a8cb4b21643c710e6a8448ab5dd757/packages/core/src/servers/websocket.ts#L33)

Proxy WebSocket connection to upstream server

## Parameters

### req

`IncomingMessage`

### socket

`Socket`

### head

`Buffer`

### target

`string`

### config?

[`WebSocketConfig`](../interfaces/WebSocketConfig.md)

## Returns

`Promise`\<`void`\>
