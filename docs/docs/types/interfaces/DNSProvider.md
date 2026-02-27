# Interface: DNSProvider

Defined in: [packages/core/src/acme/dns.ts:5](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/dns.ts#L5)

DNS Challenge Provider Interface

## Properties

### name

> **name**: `string`

Defined in: [packages/core/src/acme/dns.ts:9](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/dns.ts#L9)

Provider name

## Methods

### createTxtRecord()

> **createTxtRecord**(`domain`, `name`, `value`): `Promise`\<`void`\>

Defined in: [packages/core/src/acme/dns.ts:14](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/dns.ts#L14)

Create a TXT record for ACME DNS-01 challenge

#### Parameters

##### domain

`string`

##### name

`string`

##### value

`string`

#### Returns

`Promise`\<`void`\>

---

### deleteTxtRecord()

> **deleteTxtRecord**(`domain`, `name`): `Promise`\<`void`\>

Defined in: [packages/core/src/acme/dns.ts:19](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/dns.ts#L19)

Delete a TXT record

#### Parameters

##### domain

`string`

##### name

`string`

#### Returns

`Promise`\<`void`\>

---

### hasTxtRecord()

> **hasTxtRecord**(`domain`, `name`, `value`): `Promise`\<`boolean`\>

Defined in: [packages/core/src/acme/dns.ts:24](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/acme/dns.ts#L24)

Check if a TXT record exists

#### Parameters

##### domain

`string`

##### name

`string`

##### value

`string`

#### Returns

`Promise`\<`boolean`\>
