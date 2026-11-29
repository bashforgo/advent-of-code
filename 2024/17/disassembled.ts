let A = BigInt(Bun.argv[2]) || 0n;
let B: bigint;
let C: bigint;

do {
  B = A % 8n;
  B = B ^ 7n;
  C = A >> B;
  A = A >> 3n;
  B = B ^ 7n;
  B = B ^ C;
  console.log(B % 8n);
} while (A !== 0n);
