const http = require("node:http");

function sendJson(response, statusCode, body) {
  const payload = JSON.stringify(body);
  response.writeHead(statusCode, {
    "content-type": "application/json",
    "content-length": Buffer.byteLength(payload),
  });
  response.end(payload);
}

function add(a, b) {
  return a + b;
}

function readJson(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    request.setEncoding("utf8");

    request.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_048_576) {
        reject(new Error("Request body is too large"));
        request.destroy();
      }
    });
    request.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Request body must be valid JSON"));
      }
    });
  });
}

function createServer() {
  return http.createServer(async (request, response) => {
    const url = new URL(request.url, "http://localhost");

    if (request.method === "GET" && url.pathname === "/openapi.json") {
      const spec = require("./openapi");
      sendJson(response, 200, spec);
      return;
    }

    if (request.method !== "POST" || !["/add", "/addition"].includes(url.pathname)) {
      sendJson(response, 404, {
        error: "Not found",
      });
      return;
    }

    let operand;
    try {
      operand = await readJson(request);
    } catch (error) {
      sendJson(response, 400, {
        error: error.message,
      });
      return;
    }

    if (
      !operand ||
      typeof operand !== "object" ||
      Array.isArray(operand) ||
      typeof operand.a !== "number" ||
      typeof operand.b !== "number" ||
      !Number.isFinite(operand.a) ||
      !Number.isFinite(operand.b)
    ) {
      sendJson(response, 400, {
        error: "a and b must be finite numbers",
      });
      return;
    }

    const sum = add(operand.a, operand.b);
    if (!Number.isFinite(sum)) {
      sendJson(response, 400, {
        error: "The result must be a finite number",
      });
      return;
    }

    sendJson(response, 200, {
      result: sum,
      sum,
    });
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createServer().listen(port, () => {
    console.log(`Calculator API listening on port ${port}`);
  });
}

module.exports = { add, createServer };
