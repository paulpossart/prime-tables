# Prime Tables coding challenge
Thank you for taking the time to look at my entry for the coding challenge!

Once you have cloned the repository and installed the dependencies, use the following commands to run the program, run the tests and view test coverage:

```bash
npm run prime

npm run test

npm run coverage
```

## What I'm pleased with:
- I'm pleased with the initial algorithm I wrote to test whether a number is prime. It's not the most efficient approach as it checks each potential prime against every previous number, but it worked well enough to get the rest of the program up and running, and I wrote it without recourse to the internet or AI. After getting the complete app working I then checked the internet for improvements and incorporated the square root and odd-number optimisations.

- I like my output, it looks tidy and remains consistent for primes up to five digits. On my fullscreen console it's good for an input of up to 30 primes.

## Improvements
- My output function could be made more universal by checking the number of digits in the last prime, and then using .padStart() to dynamically format the columns for an even output, regardless of how many primes were generated. However, I felt I'd used enough time on the challenge to try and implement this.

- The prime generation algorithm could be improved further by only using the array of previously discovered primes as divisors against which to check potential primes. I have some notes on the Sieve of Eratosthenes, and would like to try a solution based on that, but given the time constraint I felt that my original solution would be quicker to implement.