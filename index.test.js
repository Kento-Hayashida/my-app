const { test } = require("node:test");
const assert = require("node:assert");
const { greet, add, subtract, multiply } = require("./index");

test("greet は名前を含む挨拶を返す", () => {
  assert.strictEqual(greet("太郎"), "こんにちは、太郎さん！");
});

test("add は2つの数値を足す", () => {
  assert.strictEqual(add(1, 2), 3);
  assert.strictEqual(add(-1, 1), 0);
});

test("subtract は2つの数値を引く", () => {
  assert.strictEqual(subtract(5, 3), 2);
  assert.strictEqual(subtract(0, 1), -1);
});

test("multiply は2つの数値を掛ける", () => {
  assert.strictEqual(multiply(3, 4), 12);
  assert.strictEqual(multiply(-2, 5), -10);
});
