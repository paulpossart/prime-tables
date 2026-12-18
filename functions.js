export function generatePrimes(num) {
    const primesArray = [2];
    let primeCandidate = 3;
    let arrayLength = 1;

    while (arrayLength < num) {
        let divisor = 2;
        let isPrime = true;
        let primeCandSqrRt = primeCandidate ** 0.5;

        while (divisor <= primeCandSqrRt) {
            if (primeCandidate % divisor === 0) {
                isPrime = false;
                break;
            }
            divisor++;
        }

        if (isPrime) {
            primesArray[arrayLength] = primeCandidate;
            arrayLength++;
        }
        primeCandidate += 2;
    }
    return primesArray;
};

export function generateTable(
    num,
    primeGenerator = generatePrimes
) {
    const firstRow = primeGenerator(num);
    const primeTable = [firstRow];
    let tableLength = 1;

    for (let n of firstRow) {
        const row = [n];
        let rowLength = 1;

        for (let idx = 0; idx < num; idx++) {
            let x = n * firstRow[idx];
            row[rowLength] = x;
            rowLength++;
        }
        primeTable[tableLength] = row;
        tableLength++;
    }
    return primeTable;
};

export function renderTable(
    num,
    tableGenerator = generateTable,
    primeGenerator = generatePrimes
) {
    const table = tableGenerator(num, primeGenerator);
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
