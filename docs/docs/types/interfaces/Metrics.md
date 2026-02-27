# Interface: Metrics

Defined in: packages/core/src/types.ts:22

## Methods

### gauge()

> **gauge**(`name`, `value`, `tags?`): `void`

Defined in: packages/core/src/types.ts:25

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

Defined in: packages/core/src/types.ts:24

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

Defined in: packages/core/src/types.ts:23

#### Parameters

##### name

`string`

##### tags?

`Record`\<`string`, `string`\>

#### Returns

`void`
