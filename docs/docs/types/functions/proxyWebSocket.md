# Function: proxyWebSocket()

> **proxyWebSocket**(`req`, `socket`, `head`, `target`, `config?`): `Promise`\<`void`\>

Defined in: [packages/core/src/servers/websocket.ts:34](https://github.com/mensreversa/serve0/blob/d5c2e52f985b420a459ee24f7e388ef73861e0b3/packages/core/src/servers/websocket.ts#L34)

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
