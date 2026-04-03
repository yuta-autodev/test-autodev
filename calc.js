/**
 * Simple expression parser and evaluator.
 * Supports: +, -, *, /, % (modulo), ^ (power), parentheses, negative numbers.
 *
 * Uses recursive descent parsing for safe evaluation (no eval()).
 */

class Parser {
  constructor(expression) {
    this.expr = expression.replace(/\s+/g, "");
    this.pos = 0;
  }

  parse() {
    const result = this.parseAddSub();
    if (this.pos < this.expr.length) {
      throw new Error(`Unexpected character: '${this.expr[this.pos]}'`);
    }
    return result;
  }

  // Addition and subtraction (lowest precedence)
  parseAddSub() {
    let left = this.parseMulDiv();
    while (this.pos < this.expr.length) {
      const op = this.expr[this.pos];
      if (op !== "+" && op !== "-") break;
      this.pos++;
      const right = this.parseMulDiv();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  // Multiplication, division, modulo
  parseMulDiv() {
    let left = this.parsePower();
    while (this.pos < this.expr.length) {
      const op = this.expr[this.pos];
      if (op !== "*" && op !== "/" && op !== "%") break;
      this.pos++;
      const right = this.parsePower();
      if (op === "*") {
        left = left * right;
      } else if (op === "/") {
        if (right === 0) throw new Error("Division by zero");
        left = left / right;
      } else {
        if (right === 0) throw new Error("Division by zero");
        left = left % right;
      }
    }
    return left;
  }

  // Power (right-associative)
  parsePower() {
    const base = this.parseUnary();
    if (this.pos < this.expr.length && this.expr[this.pos] === "^") {
      this.pos++;
      const exp = this.parsePower(); // right-associative
      return Math.pow(base, exp);
    }
    return base;
  }

  // Unary plus/minus
  parseUnary() {
    if (this.pos < this.expr.length && this.expr[this.pos] === "-") {
      this.pos++;
      return -this.parseUnary();
    }
    if (this.pos < this.expr.length && this.expr[this.pos] === "+") {
      this.pos++;
      return this.parseUnary();
    }
    return this.parsePrimary();
  }

  // Numbers and parenthesized expressions
  parsePrimary() {
    // Parentheses
    if (this.expr[this.pos] === "(") {
      this.pos++;
      const result = this.parseAddSub();
      if (this.expr[this.pos] !== ")") {
        throw new Error("Missing closing parenthesis");
      }
      this.pos++;
      return result;
    }

    // Number
    const start = this.pos;
    while (
      this.pos < this.expr.length &&
      (this.expr[this.pos] >= "0" && this.expr[this.pos] <= "9" || this.expr[this.pos] === ".")
    ) {
      this.pos++;
    }

    if (this.pos === start) {
      throw new Error(
        this.pos < this.expr.length
          ? `Unexpected character: '${this.expr[this.pos]}'`
          : "Unexpected end of expression"
      );
    }

    const num = parseFloat(this.expr.slice(start, this.pos));
    if (isNaN(num)) {
      throw new Error("Invalid number");
    }
    return num;
  }
}

function calculate(expression) {
  const parser = new Parser(expression);
  return parser.parse();
}

function isValidExpression(expression) {
  // Only allow digits, operators, parentheses, dots, spaces
  return /^[\d+\-*/%.^() ]+$/.test(expression);
}

module.exports = { calculate, isValidExpression };
