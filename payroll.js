const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => rl.question(question, (ans) => resolve(ans.trim())));
}

async function main() {
  console.log('Payroll Calculator');

  let numEmployees;
  while (true) {
    const n = await ask('Enter number of employees (minimum 3): ');
    numEmployees = parseInt(n, 10);
    if (!isNaN(numEmployees) && numEmployees >= 3) break;
    console.log('Please enter an integer >= 3.');
  }

  const employees = [];

  for (let i = 0; i < numEmployees; i++) {
    console.log(`\nEmployee ${i + 1}:`);

    let name = await ask('  Name: ');
    while (!name) {
      console.log('  Name cannot be empty.');
      name = await ask('  Name: ');
    }

    let wage;
    do {
      const w = await ask('  Hourly wage: ');
      wage = parseFloat(w);
      if (isNaN(wage) || wage <= 0) console.log('  Wage must be a positive number.');
    } while (isNaN(wage) || wage <= 0);

    let hours;
    do {
      const h = await ask('  Hours worked (0 - 80): ');
      hours = parseFloat(h);
      if (isNaN(hours) || hours < 0 || hours > 80) console.log('  Hours must be between 0 and 80.');
    } while (isNaN(hours) || hours < 0 || hours > 80);

    const regularHours = Math.min(40, hours);
    const overtimeHours = Math.max(0, hours - 40);
    const regularPay = regularHours * wage;
    const overtimePay = overtimeHours * wage * 1.5;
    const totalPay = regularPay + overtimePay;

    employees.push({
      name,
      wage,
      hours,
      regularHours,
      overtimeHours,
      regularPay,
      overtimePay,
      totalPay,
    });
  }

  // Determine highest total pay (may be multiple)
  const maxTotal = Math.max(...employees.map((e) => e.totalPay));

  // Print formatted report
  console.log('\nPayroll Report');
  console.log('='.repeat(72));
  const header = `${'Name'.padEnd(22)} ${'Hours'.padStart(6)} ${'Regular'.padStart(12)} ${'Overtime'.padStart(12)} ${'Total'.padStart(12)}`;
  console.log(header);
  console.log('-'.repeat(72));

  employees.forEach((e) => {
    const mark = e.totalPay === maxTotal ? ' <- Highest Paid' : '';
    const line = `${e.name.padEnd(22)} ${e.hours.toFixed(2).padStart(6)} ${e.regularPay.toFixed(2).padStart(12)} ${e.overtimePay.toFixed(2).padStart(12)} ${e.totalPay.toFixed(2).padStart(12)}${mark}`;
    console.log(line);
  });

  console.log('='.repeat(72));
  rl.close();
}

main().catch((err) => {
  console.error('Unexpected error:', err);
  rl.close();
});
