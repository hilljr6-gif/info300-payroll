const readline = require("readline-sync");

// Accept command-line argument(s) or fall back to interactive prompt
let inputStr;
const arg = process.argv.slice(2).join(" ");
if (arg && arg.length > 0) {
  inputStr = arg;
} else {
  inputStr = readline.question("Enter a string: ");
}

const counts = {};
const order = [];
let firstRepeated = null;

for (const ch of inputStr.toLowerCase()) {
  if (ch >= "a" && ch <= "z") {
    if (!counts[ch]) {
      counts[ch] = 1;
      order.push(ch);
    } else {
      counts[ch] += 1;
      if (counts[ch] === 2 && firstRepeated === null) {
        firstRepeated = ch;
      }
    }
  }
}

console.log("Letter frequencies:");
for (const ch of order) {
  console.log(`${ch}: ${counts[ch]}`);
}

if (firstRepeated) {
  console.log(`First repeated letter: ${firstRepeated}`);
} else {
  console.log("First repeated letter: None");
}
