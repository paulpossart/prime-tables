import { renderTable } from "./functions.js";

process.stdout.write('Please input a number: ');

process.stdin.on('data', (data) => {
    const num = Number(data);

    if (num < 1) {
        console.log('Input must be greater than 0, please try again.');
        process.stdout.write('Please input a number: ');
    } else {
        console.log(renderTable(num));
        process.exit();
    }
});
