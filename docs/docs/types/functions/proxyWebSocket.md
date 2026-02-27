# Function: proxyWebSocket()

> **proxyWebSocket**(`req`, `socket`, `head`, `target`, `config?`): `Promise`\<`void`\>

Defined in: [packages/core/src/servers/websocket.ts:34](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/servers/websocket.ts#L34)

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
