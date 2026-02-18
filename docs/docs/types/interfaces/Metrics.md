# Interface: Metrics

Defined in: [packages/core/src/types.ts:22](https://github.com/mensreversa/serve0/blob/7c628817bb1f94d3c35bc3a6d506b03f1e1bc482/packages/core/src/types.ts#L22)

## Methods

### gauge()

> **gauge**(`name`, `value`, `tags?`): `void`

Defined in: [packages/core/src/types.ts:25](https://github.com/mensreversa/serve0/blob/7c628817bb1f94d3c35bc3a6d506b03f1e1bc482/packages/core/src/types.ts#L25)

#### Parameters

##### name

`string`

##### value

`number`

##### tags?

`Record`\<`string`, `string`\>

#### Returns

`void`

***

### histogram()

> **histogram**(`name`, `value`, `tags?`): `void`

Defined in: [packages/core/src/types.ts:24](https://github.com/mensreversa/serve0/blob/7c628817bb1f94d3c35bc3a6d506b03f1e1bc482/packages/core/src/types.ts#L24)

#### Parameters

##### name

`string`

##### value

`number`

##### tags?

`Record`\<`string`, `string`\>

#### Returns

`void`

***

### increment()

> **increment**(`name`, `tags?`): `void`

Defined in: [packages/core/src/types.ts:23](https://github.com/mensreversa/serve0/blob/7c628817bb1f94d3c35bc3a6d506b03f1e1bc482/packages/core/src/types.ts#L23)

#### Parameters

##### name

`string`

##### tags?

`Record`\<`string`, `string`\>

#### Returns

`void`
