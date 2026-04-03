const { calculate, isValidExpression } = require("./calc");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.log(`  ✗ ${name}: ${err.message}`);
    failed++;
  }
}

function assertEqual(actual, expected) {
  if (actual !== expected) {
    throw new Error(`Expected ${expected}, got ${actual}`);
  }
}

function assertClose(actual, expected, epsilon = 1e-10) {
  if (Math.abs(actual - expected) > epsilon) {
    throw new Error(`Expected ${expected}, got ${actual}`);
  }
}

function assertThrows(fn) {
  try {
    fn();
    throw new Error("Expected an error to be thrown");
  } catch (err) {
    if (err.message === "Expected an error to be thrown") throw err;
  }
}

console.log("Basic arithmetic:");
test("addition", () => assertEqual(calculate("1 + 2"), 3));
test("subtraction", () => assertEqual(calculate("10 - 3"), 7));
test("multiplication", () => assertEqual(calculate("4 * 5"), 20));
test("division", () => assertEqual(calculate("20 / 4"), 5));
test("modulo", () => assertEqual(calculate("10 % 3"), 1));
test("power", () => assertEqual(calculate("2 ^ 8"), 256));

console.log("\nPrecedence:");
test("mul before add", () => assertEqual(calculate("2 + 3 * 4"), 14));
test("parentheses", () => assertEqual(calculate("(2 + 3) * 4"), 20));
test("nested parens", () => assertEqual(calculate("((1 + 2) * (3 + 4))"), 21));
test("power before mul", () => assertEqual(calculate("2 * 3 ^ 2"), 18));

console.log("\nNegative numbers:");
test("negative number", () => assertEqual(calculate("-5"), -5));
test("negative in expr", () => assertEqual(calculate("-5 + 3"), -2));
test("double negative", () => assertEqual(calculate("--5"), 5));

console.log("\nDecimals:");
test("decimal addition", () => assertClose(calculate("0.1 + 0.2"), 0.3, 1e-10));
test("decimal multiply", () => assertEqual(calculate("2.5 * 4"), 10));

console.log("\nEdge cases:");
test("division by zero", () => assertThrows(() => calculate("1 / 0")));
test("modulo by zero", () => assertThrows(() => calculate("5 % 0")));
test("missing paren", () => assertThrows(() => calculate("(1 + 2")));

console.log("\nValidation:");
test("valid expression", () => assertEqual(isValidExpression("1 + 2"), true));
test("reject letters", () => assertEqual(isValidExpression("abc"), false));
test("reject semicolons", () => assertEqual(isValidExpression("1; rm -rf"), false));

console.log(`\nResults: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
