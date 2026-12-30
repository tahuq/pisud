// tisaj: all audit
export const VERSION = "0.3.0";

export function run(argv: string[]): number {
  if (argv.length === 0) {
    console.error("usage: tisaj FILE");
    return 2;
  }
  return 0;
}
