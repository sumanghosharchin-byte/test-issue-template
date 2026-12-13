module.exports = {
  openapi: "3.0.3",
  info: {
    title: "Calculator API",
    version: "1.0.0",
  },
  paths: {
    "/add": {
      post: {
        summary: "Add two numbers",
        operationId: "add",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/AdditionRequest" },
            },
          },
        },
        responses: {
          "200": {
            description: "The sum of the two operands",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/AdditionResponse" },
              },
            },
          },
          "400": {
            description: "Invalid operands",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Error" },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      AdditionRequest: {
        type: "object",
        additionalProperties: false,
        required: ["a", "b"],
        properties: {
          a: { type: "number", description: "First numeric operand" },
          b: { type: "number", description: "Second numeric operand" },
        },
      },
      AdditionResponse: {
        type: "object",
        required: ["result", "sum"],
        properties: {
          result: { type: "number", description: "The sum of a and b" },
          sum: { type: "number", description: "The sum of a and b" },
        },
      },
      Error: {
        type: "object",
        required: ["error"],
        properties: {
          error: { type: "string" },
        },
      },
    },
  },
};
