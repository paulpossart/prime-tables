import {
    generatePrimes,
    generateTable,
    renderTable
} from "./functions";
import { describe, it, expect } from "vitest";

describe('generatePrimes', () => {
    it('returns [2, 3, 5] when input is 3', () => {
        const primes = generatePrimes(3);
        expect(primes).toEqual([2, 3, 5]);
    });

    it('generates the first 10 primes', () => {
        const primes = generatePrimes(10);
        expect(primes).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
    });

    it('generates 1000 primes', () => {
        const primes = generatePrimes(1000);
        expect(primes).toHaveLength(1000);
        expect(primes[999]).toBe(7919);
    });

    it('logs how long to generate 10000 primes', () => {
        const start = performance.now();
        const primes = generatePrimes(10000);
        const duration = performance.now() - start;

        console.log(`Generated ${primes.length} primes in: ${duration.toFixed(2)}ms`);
    });
});

describe('generateTable', () => {
    it('generates the correct first row', () => {
        const table = generateTable(3);
        expect(table[0]).toEqual([2, 3, 5]);
    });

    it('generates the correct final multiplied row', () => {
        const table = generateTable(3);
        expect(table[table.length - 1]).toEqual([5, 10, 15, 25]);
    });

    it('generates n+1 rows', () => {
        const num1 = 1;
        const num2 = 2;
        const num3 = 3;

        const table1 = generateTable(num1);
        const table2 = generateTable(num2);
        const table3 = generateTable(num3);

        expect(table1).toHaveLength(num1 + 1);
        expect(table2).toHaveLength(num2 + 1);
        expect(table3).toHaveLength(num3 + 1)
    });

    it('generates n+1 columns after row 1', () => {
        const num1 = 1;
        const num2 = 2;
        const num3 = 3;

        const table1 = generateTable(num1);
        const table2 = generateTable(num2);
        const table3 = generateTable(num3);

        table1.forEach((row, i) => {
            if (i > 0) expect(row).toHaveLength(num1 + 1);
        });
        table2.forEach((row, i) => {
            if (i > 0) expect(row).toHaveLength(num2 + 1);
        });
        table3.forEach((row, i) => {
            if (i > 0) expect(row).toHaveLength(num3 + 1);
        });
    });
});

describe('renderTable', () => {
    it('renders the first row', () => {
        const output = renderTable(3);
        expect(output).toContain('2', '3', '5');
    });

    it('renders the last row', () => {
        const output = renderTable(3);
        expect(output).toContain('5', '10', '15', '25');
    });

    it('generates the appropriate table for 1 prime', ()=>{
        const output = renderTable(1);
        expect(output).toEqual('|     |    2|\n|    2|    4|');
    });
});