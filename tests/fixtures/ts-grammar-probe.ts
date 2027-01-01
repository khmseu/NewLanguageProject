// TypeScript compiler checks for examples represented by Experimental.ebnf.
const asserted = <number>(1);
const frozen = [1] as const;
type Imported = import("node:fs", { with: { "resolution-mode": "import" } }).PathLike;
const typedArrow = (x: number): number => x;
declare const source: { value?: string } | undefined;
const optionalValue = source?.value;
type Value<T, K extends keyof T> = T[K];
type Copy<T> = { [K in keyof T]: T[K] };
type Renamed<T> = { [K in keyof T as `get${string & K}`]?: T[K] };
const greeting = `hello ${optionalValue}`;
type Greeting<T extends string> = `hello ${T}`;
function withRest(first: number, ...rest: string[]) {}
function* generator() { yield 1; }
const generatorExpression = function* () { yield 1; };
type Semicolonless = string
const withoutSemicolon = 1
const $numeric_ = [0B1_0n, 1.5e-2, 0n, 0xA_B];
const escapedStrings = ["a\n", '\x41', "\u0041"];
const escapedTemplate = `a\n\${notASubstitution}`;
const regularExpressions = [/a/, /\//, /[a/b]/];
