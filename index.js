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

console.log(generatePrimes(10));