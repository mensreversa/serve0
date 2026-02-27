# Function: proxyWebSocket()

> **proxyWebSocket**(`req`, `socket`, `head`, `target`, `config?`): `Promise`\<`void`\>

Defined in: [packages/core/src/servers/websocket.ts:34](https://github.com/mensreversa/serve0/blob/7f4cb9d9f3e23f97b58819d743aecf666ed21dd5/packages/core/src/servers/websocket.ts#L34)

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
