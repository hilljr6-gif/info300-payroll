const readline = require('readline');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function ask(question) {
	return new Promise((resolve) => rl.question(question, (ans) => resolve(ans)));
}

function letterGrade(avg) {
	if (avg >= 90) return 'A';
	if (avg >= 80) return 'B';
	if (avg >= 70) return 'C';
	if (avg >= 60) return 'D';
	return 'F';
}

async function main() {
	let current;
	// Prompt for current average (validated 0-100)
	while (true) {
		const ans = (await ask('Enter your current average (0-100): ')).trim();
		const n = parseFloat(ans);
		if (!Number.isFinite(n) || n < 0 || n > 100) {
			console.log('Please enter a number between 0 and 100.');
			continue;
		}
		current = n;
		break;
	}

	// Prompt for multiple hypothetical final scores
	let scores = [];
	while (true) {
		const ans = (await ask('Enter hypothetical final scores separated by commas (e.g. 100,90,80): ')).trim();
		if (!ans) {
			console.log('Please enter at least one score.');
			continue;
		}
		const parts = ans.split(/[,\s]+/).map((s) => s.trim()).filter(Boolean);
		const nums = parts.map((s) => parseFloat(s));
		const invalid = nums.some((n) => !Number.isFinite(n) || n < 0 || n > 100);
		if (invalid) {
			console.log('All scores must be numbers between 0 and 100. Try again.');
			continue;
		}
		scores = nums;
		break;
	}

	console.log('\nResults:');
	for (const score of scores) {
		const finalAvg = current * 0.75 + score * 0.25; // final is weighted 25%
		const finalRounded = Math.round(finalAvg * 100) / 100;
		const letter = letterGrade(finalRounded);
		let change;
		if (Math.abs(finalRounded - current) < 0.005) change = 'stayed the same';
		else if (finalRounded > current) change = 'improved';
		else change = 'declined';

		console.log('---------------------------');
		console.log('Final exam score:', score);
		console.log('Final course average:', finalRounded.toFixed(2));
		console.log('Letter grade:', letter);
		console.log(`Compared to current average (${current.toFixed(2)}):`, change);
	}
	console.log('---------------------------');
	rl.close();
}

main().catch((err) => {
	console.error(err);
	rl.close();
	process.exit(1);
});
