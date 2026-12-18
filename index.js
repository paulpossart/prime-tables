function generatePrimes(num) {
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

function generateTable(num) {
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

console.log(generateTable(4));