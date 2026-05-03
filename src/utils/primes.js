export const isPrime = (num) => {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
};

// Returns the first prime factor found
export const getFirstFactor = (num) => {
  if (num <= 1 || isPrime(num)) return null;
  if (num % 2 === 0) return 2;
  if (num % 3 === 0) return 3;
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0) return i;
    if (num % (i + 2) === 0) return i + 2;
  }
  return null;
};
