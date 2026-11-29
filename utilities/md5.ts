export const md5 = (input: string) =>
  new Bun.CryptoHasher("md5").update(input).digest("hex");
