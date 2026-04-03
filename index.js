#!/usr/bin/env node

const readline = require("readline");
const { calculate, isValidExpression } = require("./calc");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function prompt() {
  rl.question("calc> ", (input) => {
    const trimmed = input.trim();

    if (trimmed === "exit" || trimmed === "quit") {
      console.log("Bye!");
      rl.close();
      return;
    }

    if (trimmed === "help") {
      console.log("Usage: Enter an arithmetic expression");
      console.log("  Examples: 1 + 2, 10 * 3, 100 / 4, 2 ^ 8");
      console.log("  Operators: + - * / % ^ (power)");
      console.log("  Parentheses supported: (1 + 2) * 3");
      console.log('  Type "exit" or "quit" to quit');
      prompt();
      return;
    }

    if (!trimmed) {
      prompt();
      return;
    }

    try {
      if (!isValidExpression(trimmed)) {
        console.log("Error: Invalid expression");
      } else {
        const result = calculate(trimmed);
        console.log(`= ${result}`);
      }
    } catch (err) {
      console.log(`Error: ${err.message}`);
    }

    prompt();
  });
}

// Support single expression via CLI args
if (process.argv.length > 2) {
  const expr = process.argv.slice(2).join(" ");
  try {
    if (!isValidExpression(expr)) {
      console.error("Error: Invalid expression");
      process.exit(1);
    }
    const result = calculate(expr);
    console.log(result);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
} else {
  console.log('Simple Calculator (type "help" for usage, "exit" to quit)');
  prompt();
}
