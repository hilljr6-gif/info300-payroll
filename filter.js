const readline = require("readline-sync");

// Accept command-line argument or fall back to interactive prompt
let n;
const arg = process.argv[2];
if (arg !== undefined) {
  n = Number(arg);
  if (!Number.isInteger(n) || n <= 0) {
    console.error("Invalid command-line argument. Provide a positive integer greater than 0.");
    process.exit(1);
  }
} else {
  n = Number(readline.question("Enter the number of Fibonacci numbers to generate (>0): "));
  while (!Number.isInteger(n) || n <= 0) {
    n = Number(readline.question("Invalid input. Enter a positive integer greater than 0: "));
  }
}

// Generate first n Fibonacci numbers (starting with 0, 1)
const fib = [];
for (let i = 0; i < n; i++) {
  if (i === 0) fib.push(0);
  else if (i === 1) fib.push(1);
  else fib.push(fib[i - 1] + fib[i - 2]);
}

// Filter odd numbers
const oddFib = fib.filter((x) => x % 2 !== 0);

console.log(`Full sequence: [${fib.join(", ")}]`);
console.log(`Odd Fibonacci numbers: [${oddFib.join(", ")}]`);
