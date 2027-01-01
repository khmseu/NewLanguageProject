// TypeScript compiler checks for examples represented by Experimental.ebnf.
const asserted = <number>(1);
const frozen = [1] as const;
type Imported = import("node:fs", { with: { "resolution-mode": "import" } }).PathLike;
const typedArrow = (x: number): number => x;
