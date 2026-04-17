const readline = require("readline-sync"); // <-- REQUIRED

// Function to check if a number is prime
function isPrime(num) {
  if (num < 2) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }

  return true;
}

// Prompt user for input
// Accept command-line argument or fall back to interactive prompt
let n;
const arg = process.argv[2];
if (arg !== undefined) {
  n = Number(arg);
  if (!Number.isInteger(n) || n <= 0 || n > 1000) {
    console.error("Invalid command-line argument. Provide a positive integer up to 1000.");
    process.exit(1);
  }
} else {
  n = Number(readline.question("Enter a positive number (<= 1000): "));

  // Validate input
  while (!Number.isInteger(n) || n <= 0 || n > 1000) {
    n = Number(readline.question("Invalid input. Enter a positive integer up to 1000: "));
  }
}

// Find all prime numbers up to n
let primes = [];

for (let i = 2; i <= n; i++) {
  if (isPrime(i)) {
    primes.push(i);
  }
}

// Display primes
console.log(`Primes up to ${n}: [${primes.join(", ")}]`);

// Check if enough primes exist
if (primes.length < 2) {
  console.log("Not enough prime numbers to calculate gaps.");
} else {
  let largestGap = 0;
  let gapStart = primes[0];
  let gapEnd = primes[1];
  let totalGap = 0;

  // Calculate gaps
  for (let i = 0; i < primes.length - 1; i++) {
    let gap = primes[i + 1] - primes[i];
    totalGap += gap;

    // Keep FIRST largest gap (tie rule)
    if (gap > largestGap) {
      largestGap = gap;
      gapStart = primes[i];
      gapEnd = primes[i + 1];
    }
  }

  // Calculate average gap
  let averageGap = totalGap / (primes.length - 1);

  // Output results
  console.log(`The largest gap is ${largestGap}, between ${gapStart} and ${gapEnd}`);
  console.log(`The average gap is ${averageGap.toFixed(2)}`);
}