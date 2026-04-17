const readlineSync = require('readline-sync');

/*
  Fixes applied to legacy even-counter program:

  1) Input parsing (strings -> numbers)
     - Bug: original code used readline-sync to get inputs but never converted
       the returned strings to numbers. This caused numeric comparisons and
       loops to behave incorrectly.
     - Fix: convert raw inputs to Number and validate with Number.isNaN.

  2) Even check logic
     - Bug: original used `if (i / 2 == 0)` which divides instead of using
       the modulus operator; the condition never matched for evens.
     - Fix: use `i % 2 === 0` to test evenness.

  3) Counter increment
     - Bug: original used `count =+ 1`, which assigns `+1` to count each time
       instead of incrementing (it is parsed as `count = (+1)`).
     - Fix: use `count += 1` to increment properly.

  4) Non-integer inputs
     - Bug: the legacy program didn't handle decimals. If decimals were
       provided, loop bounds could be unexpected.
     - Fix: use `Math.trunc` to convert to integer bounds (keeps behavior
       predictable) after validating numeric input.

  5) Start/end ordering
     - Bug: if the user entered a start greater than end, the original loop
       would not run and the result would be misleading.
     - Fix: swap values when `start > end` so the program counts across the
       inclusive range regardless of input order.

  6) Output format
     - Preserve the original console output style but with corrected values.

  These changes ensure correct counting of even numbers and robust handling
  of common bad inputs while keeping prompts and output consistent with the
  original exercise.
*/

// Read and parse inputs (keep prompts the same as the legacy program)
let startRaw = readlineSync.question("Enter start number: ");
let endRaw = readlineSync.question("Enter end number: ");

let start = Number(startRaw);
let end = Number(endRaw);

if (Number.isNaN(start) || Number.isNaN(end)) {
  console.error('Please enter valid numbers.');
  process.exit(1);
}

// Use integer bounds (truncate decimals)
start = Math.trunc(start);
end = Math.trunc(end);

// Ensure start <= end
if (start > end) {
  const tmp = start;
  start = end;
  end = tmp;
}

let count = 0;
for (let i = start; i <= end; i++) {
  if (i % 2 === 0) {
    count += 1;
  }
}

console.log("Even numbers between " + start + " and " + end + ": " + count);
