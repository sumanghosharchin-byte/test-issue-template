# Calculator API

Dependency-free Node.js API for adding two numbers.

## Run

```bash
npm start
```

The API listens on port `3000` by default. Set `PORT` to use another port.

## Add two numbers

```bash
curl -X POST http://localhost:3000/add \
  -H 'content-type: application/json' \
  -d '{"a": 2, "b": 3}'
```

Response:

```json
{"result":5,"sum":5}
```

The OpenAPI 3.0 specification is available in `openapi.yaml`. The runtime also exposes it as JSON at `GET /openapi.json`.
