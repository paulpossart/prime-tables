export function generatePrimes(num) {
    const primesArray = [];
    let primeCandidate = 2;

    for (let i = 0; primesArray.length < num; i++) {
        let divisor = 2;

        while (primeCandidate !== divisor) {
            if (primeCandidate % divisor === 0) {
                break;
            }
            divisor++;
        }

        if (primeCandidate === divisor) {
            primesArray.push(primeCandidate);
        }
        primeCandidate++;
    }
    return primesArray;
};

export function generateTable(num) {
    const firstRow = generatePrimes(num);
    const primeTable = [firstRow];

    for (let n of firstRow) {
        const row = [n];

        for (let idx = 0; idx < num; idx++) {
            let x = n * firstRow[idx];
            row.push(x);
        }
        primeTable.push(row);
    }
    return primeTable;
};

export function renderTable(num) {
    const table = generateTable(num);
    let output = '|     |';
    let rowCount = 0;

    for (let row of table) {

        for (let n of row) {
            if (n < 10) output += '    ' + n + '|';
            else if (n < 100) output += '   ' + n + '|';
            else if (n < 1000) output += '  ' + n + '|';
            else if (n < 10000) output += ' ' + n + '|';
            else output += n + '|';
        }
        rowCount++;

        if (rowCount < num + 1) output += '\n|';
    }
    return output.toString();
}
