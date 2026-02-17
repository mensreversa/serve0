---
sidebar_position: 2
---

# Usage Guide

## Installation

```bash
npm install @serve0/core
```

## Basic Server

```typescript
import { Serve0 } from '@serve0/core';

const app = new Serve0();

app.get('/', (req, res) => {
  res.send('Hello from the Edge!');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

## Middleware

```typescript
app.use((req, res, next) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next();
});
```
