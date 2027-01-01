// TypeScript compiler checks for examples represented by Experimental.ebnf.
import type FsProbe = require("node:fs");
type FsPathProbe = FsProbe.PathLike;
enum EnumInitializerProbe {
  Negative = -1,
  Inverted = ~Negative,
  Parenthesized = (1 << 2),
  Computed = (() => 1)(),
}
abstract class AbstractAutoAccessorProbe {
  abstract accessor value: number;
}
class AutoAccessorProbe {
  accessor value!: number;
  accessor #secret = 1;
}
const asserted = <number>(1);
const frozen = [1] as const;
type Imported = import("node:fs", { with: { "resolution-mode": "import" } }).PathLike;
const typedArrow = (x: number): number => x;
declare const source: { value?: string } | undefined;
declare var ambientVarProbe: number;
export declare var exportedVarProbe: string;
declare const ambientLiteralProbe = 1;
declare namespace AmbientConstProbe {
  const member: number;
}
const optionalValue = source?.value;
const nonNullValue = source!
  .value;
declare function getOptionalObjectProbe(): { value: string } | undefined;
declare function getOptionalFunctionProbe(): (() => number) | undefined;
const assertedCallPropertyProbe = getOptionalObjectProbe()!.value;
const assertedCallResultProbe = getOptionalFunctionProbe()!();
declare function genericFactoryProbe(): <T>(value: T) => T;
const specializedCallResultProbe = genericFactoryProbe()<string>;
const specializedCallLineBreakProbe = genericFactoryProbe()
  <string>;
const specializedOptionalCallProbe = genericFactoryProbe()<string>?.("value");
const specializedIndexProbe = genericFactoryProbe()<string>
  ["name"];
const specializedParenthesizedPropertyProbe = (genericFactoryProbe()<string>).name;
declare const optionalGenericFactoryProbe: (() => <T>(value: T) => T) | undefined;
declare const optionalGenericHolderProbe: { identity: <T>(value: T) => T } | undefined;
const optionalSpecializedProbe = optionalGenericFactoryProbe?.()<string>;
const optionalSpecializedMemberProbe = optionalGenericHolderProbe?.identity<string>;
const optionalSpecializedResultProbe = optionalSpecializedProbe?.("value");
const tagOwnerProbe = { tag(parts: TemplateStringsArray) { return parts[0]; } };
declare function tagFactoryProbe(): typeof tagOwnerProbe.tag;
const ordinaryTaggedProbe = tagOwnerProbe.tag`hello`;
const callTaggedProbe = tagFactoryProbe()`hello`;
const parenthesizedOptionalTaggedProbe = (tagOwnerProbe?.tag)`hello`;
let definiteBinding!:
  number;
type Value<T, K extends keyof T> = T[K];
type ArrayTypeProbe = string[];
type ThisLabelTupleProbe = [this?: string];
type NewRestTupleProbe = [...new: string[]];
function withThisProbe(this: Date, value: number) { return this.getTime() + value; }
type ThisCallbackProbe = (this: Date, value: number) => number;
type Copy<T> = { [K in keyof T]: T[K] };
type Renamed<T> = { [K in keyof T as `get${string & K}`]?: T[K] };
const greeting = `hello ${optionalValue}`;
type Greeting<T extends string> = `hello ${T}`;
function withRest(first: number, ...rest: string[]) {}
function* generator() { yield 1; }
function* yieldFormsProbe() {
  yield;
  yield 1;
  yield* [2];
  yield*
    [3];
  yield
  4;
}
const generatorExpression = function* () { yield 1; };
type Semicolonless = string
const withoutSemicolon = 1
const $numeric_ = [0B1_0n, 1.5e-2, 0n, 0xA_B];
const escapedStrings = ["a\n", '\x41', "\u0041"];
const escapedTemplate = `a\n\${notASubstitution}`;
const regularExpressions = [/a/, /\//, /[a/b]/];
async function fetchValue() { return 1; }
async function* asyncGenerator() { yield 1; }
const asyncFunctionExpression = async function () { return 1; };
const asyncGeneratorExpression = async function* () { yield 1; };
type NodeFsNamespace = typeof import("node:fs");
type ReadFile = typeof import("node:fs").readFile;
type NodeFsWithAttributes = typeof import("node:fs", { with: { "resolution-mode": "import" } });
function identity<T>(value: T) { return value; }
type StringIdentity = typeof identity<string>;
const asyncBare = async (value: number) => value;
const asyncGeneric = async <T>(value: T): Promise<T> => value;
const namedAsync = (async: number) => async;
type NegativeNumber = -1;
type NegativeBigInt = -1n;
type NegativeHex = -0xF;
declare function ambientFunction(value: number): void;
declare namespace AmbientNamespace {
  function convert(value: string): number;
}
function overloaded(value: string): string;
function overloaded(value: number): number;
function overloaded(value: string | number): string | number { return value; }
interface NewlineSeparatedMembers {
  first: string
  second: number
  method(): void
}
interface CommentSeparatedMembers {
  first: string /* comment
  */ second: number
}
type IndexKeyProbe = string | symbol;
interface IndexSignatureProbe {
  [key: `data-${string}`]: string;
  [key: IndexKeyProbe]: string;
}
class ClassIndexSignatureProbe {
  [key: string | symbol]: string;
}
const values = [1, 2];
const sparse: (number | undefined)[] = [1,,2];
const onlyHoles: (number | undefined)[] = [,,];
const spreadArray = [...values];
const mixedArray: (number | undefined)[] = [, 1,, ...values,];
function consumeAll(...items: number[]) {}
consumeAll(...values);
consumeAll(1, ...values, 2,);
const [, secondValue] = values;
const [firstValue, , thirdValue] = values;
const [, ...remainingValues] = values;
const [defaultValue = 0, , ...remainingAfterDefault] = values;
const bindingObject = { first: 1, second: 2 };
const { ...objectCopy } = bindingObject;
const { first: objectFirst, ...objectRemaining } = bindingObject;
for (let index = 0; index < 3; index++) {}
for (const [left, right] of [[1, 2]]) {}
let current: number;
for (current of values) {}
for (const key in bindingObject) {}
for (const fixed = 1; fixed < 0;) {}
for (const item of (consumeAll(), values)) {}
async function iterateValues() {
  for await (const item of values) {}
}
const disposableResources = [{ [Symbol.dispose]() {} }];
using standaloneResource = disposableResources[0]!;
const { value: destructuredConstant } = { value: 1 };
for (using resource of disposableResources) {}
for (using resource = disposableResources[0]!, other = disposableResources[0]!; false;) {}
async function iterateDisposableResources() {
  for (await using resource of disposableResources) {}
  for await (await using resource of disposableResources) {}
  for (await using resource = disposableResources[0]!; false;) {}
}
const methodExample = {
  get value(): number { return 1; },
  set value(next: number) {},
  async load() { return 1; },
  async *stream() { yield 1; },
  "name": 1,
  123: 2,
};
class ClassMemberExample {
  public static readonly count = 1;
  #hidden = 1;
  async *#stream() { yield this.#hidden; }
  get #value() { return this.#hidden; }
  set #value(value: number) { this.#hidden = value; }
}
function newTargetProbe() { return new.target; }
const moduleUrlProbe = import.meta.url;
class SuperBaseProbe {
  method() { return 1; }
}
class SuperDerivedProbe extends SuperBaseProbe {
  override method() { return super.method() + super["method"](); }
}
class ThisPredicateProbe {
  isReady(): this is this & { ready: true } { return true; }
  assertReady(): asserts this is this & { ready: true } {}
  assertThis(): asserts this {}
}
class FieldAndStaticBlockExample {
  definite!: string;
  optional?: number = 1;
  #privateDefinite!: number;
  static count = 0;
  static { this.count++; }
}
abstract class AbstractMemberExample {
  abstract execute(value: string): string
  abstract get item(): number
  abstract set item(value: number)
  convert(value: string): string;
  convert(value: number): number;
  convert(value: string | number): string | number { return value; }
}
class ConstructorOverloadExample {
  constructor(value: string);
  constructor(value: string) {}
}
class PrivateOverloadExample {
  #work(value: string): string;
  #work(value: number): number;
  #work(value: string | number): string | number { return value; }
}
class SemicolonlessFieldExample {
  [key: string]: number
  first = 1
  second = 2
}
function decorateMember(_value: unknown, _context: unknown) {}
const DecoratedClassExpressionProbe = @decorateMember class {};
class DecoratedMemberExample {
  @decorateMember
  method() {}
  @decorateMember
  field = 1;
  @decorateMember
  accessor decorated = 1;
  constructor(public readonly name: string) {}
}
class ParameterModifierBase { prop = ""; }
class ParameterModifierDerived extends ParameterModifierBase {
  constructor(public override readonly prop: string) { super(); }
}
namespace ExecutableNamespace {
  let count = 0;
  count++;
  export var total = count;
}
namespace AliasRootExample {
  export namespace Inner { export class Item {} }
}
namespace AliasScopeExample {
  import Local = AliasRootExample.Inner;
  export import Shared = AliasRootExample.Inner;
  export const item = new Local.Item();
}
function decoratorFactoryExample() { return decorateMember; }
const decoratorHolderExample = { decorateMember };
class ParenthesizedDecoratorExample {
  @(decorateMember)
  first() {}
  @(decoratorFactoryExample())
  second() {}
  @(decoratorHolderExample.decorateMember)
  third() {}
}
const explicitTypeArgument = identity<number>(1);
type EmptyTypeParameters<> = string;
let assigned = 0;
({ assigned = 1 } = { assigned: 2 });
let nested = 0;
({ child: { nested = 1 } } = { child: { nested: 2 } });
let nestedArray = 0;
([{ nestedArray = 1 }] = [{ nestedArray: 2 }]);
for ({ assigned = 1 } of [{ assigned: 2 }]) {}
