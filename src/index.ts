// jadaf: cname count
export const VERSION = "0.3.0";

export function run(argv: string[]): number {
  if (argv.length === 0) {
    console.error("usage: jadaf FILE");
    return 2;
  }
  return 0;
}
