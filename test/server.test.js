const assert = require("node:assert/strict");
const test = require("node:test");
const { add, createServer } = require("../src/server");

async function withServer(run) {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();

  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  }
}

test("add sums finite numbers", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-1.5, 2.5), 1);
});

test("POST /add returns the sum", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/add`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ a: 2, b: 3 }),
    });

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { result: 5, sum: 5 });
  });
});

test("POST /add rejects invalid operands", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/add`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ a: "2", b: 3 }),
    });

    assert.equal(response.status, 400);
    assert.equal((await response.json()).error, "a and b must be finite numbers");
  });
});
