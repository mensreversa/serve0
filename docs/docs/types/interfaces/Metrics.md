# Interface: Metrics

Defined in: [packages/core/src/types.ts:22](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/types.ts#L22)

## Methods

### gauge()

> **gauge**(`name`, `value`, `tags?`): `void`

Defined in: [packages/core/src/types.ts:25](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/types.ts#L25)

#### Parameters

##### name

`string`

##### value

`number`

##### tags?

`Record`\<`string`, `string`\>

#### Returns

`void`

---

### histogram()

> **histogram**(`name`, `value`, `tags?`): `void`

Defined in: [packages/core/src/types.ts:24](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/types.ts#L24)

#### Parameters

##### name

`string`

##### value

`number`

##### tags?

`Record`\<`string`, `string`\>

#### Returns

`void`

---

### increment()

> **increment**(`name`, `tags?`): `void`

Defined in: [packages/core/src/types.ts:23](https://github.com/mensreversa/serve0/blob/b3a1995e427f854e983db32e16d1582509ccc4b9/packages/core/src/types.ts#L23)

#### Parameters

##### name

`string`

##### tags?

`Record`\<`string`, `string`\>

#### Returns

`void`
