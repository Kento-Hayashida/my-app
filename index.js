function greet(name) {
  return `こんにちは、${name}さん！`;
}

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

module.exports = { greet, add, subtract, multiply };

// 直接実行された場合
if (require.main === module) {
  console.log(greet("世界"));
  console.log(`1 + 2 = ${add(1, 2)}`);
  console.log(`5 - 3 = ${subtract(5, 3)}`);
  console.log(`3 × 4 = ${multiply(3, 4)}`);
}
