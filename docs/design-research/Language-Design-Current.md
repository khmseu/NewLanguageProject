# Current Language Design

This document summarizes the language decisions that are currently approved,
organized by subject. It omits the decision history, unapproved proposals, and
open questions; omission does not imply that a question has been settled.

The detailed decision text and its qualifications are in
[Language Design](./Language-Design.md). The complete precedence table is in
[Operator binding](../operator-binding.md). This summary is not a replacement
for either source.

## Table of contents

- [Language structure and implementation boundary](#language-structure-and-implementation-boundary)
- [Source text, Unicode, and identifiers](#source-text-unicode-and-identifiers)
- [Comments and literals](#comments-and-literals)
- [Numeric literals](#numeric-literals)
- [Expressions, delimiters, and operators](#expressions-delimiters-and-operators)
- [Declarations, types, and name resolution](#declarations-types-and-name-resolution)
- [Values and object model](#values-and-object-model)
- [Packages and manifests](#packages-and-manifests)
  - [Manifest examples](#manifest-examples)

## Language structure and implementation boundary

- The language uses an operator/operand syntax model. The selected syntax for
  declarations, functions, types, blocks, classes, packages, and imports is
  interpreted within that model; no separate keyword-token category or
  construct-specific parser syntax is required.
- Keyword-like forms are predefined identifiers. Their special meaning comes
  from semantic name lookup, not lexical or parser keyword recognition.
- TypeScript is the selected implementation language. The initial compiler
  foundation is the source layer, lexer, and parser; an AST, semantic analyzer,
  runtime, and code generator are not part of that initial scope.

## Source text, Unicode, and identifiers

- Source is UTF-8. An initial UTF-8 BOM is ignored as a token but retained in
  original-source offsets; malformed UTF-8 is diagnosed.
- Unicode behavior uses Unicode 18.0.0. Physical line endings are LF, CR,
  CRLF, NEL, VT, FF, LS, and PS; CRLF counts as one. Unicode `White_Space`
  characters separate tokens, with those line endings retaining their
  line-ending behavior.
- `\uXXXX` and `\UXXXXXXXX` are translated globally before tokenization using
  the selected Java-style eligibility rule and one pass. Malformed escapes
  and non-scalar values are errors. Generated hard line breaks have the
  relevant lexical effects of physical line endings.
- Identifiers match `XID_Start XID_Continue*`, are case-sensitive, and are
  tokenized before normalization. Their internal lookup/equality form is
  NFKC; their user-facing form is NFC. There is no whole-source normalization.
- Tokens and syntax nodes retain original-source spans as zero-based,
  half-open UTF-8 byte ranges. Diagnostics use one-based physical lines and
  columns counted in Unicode scalar values; a tab counts as one column.

## Comments and literals

- `//` starts a line comment. `/* ... */` is a non-nesting block comment.
  Comments separate tokens and do not join text on either side.
- Character literals use `'...'`; ordinary strings use `"..."`. Literal
  content is NFC-normalized after global Unicode translation and before
  ordinary escape processing. It is not normalized again after escapes.
- A character literal must decode to exactly one Unicode scalar. Ordinary
  quoted literals cannot contain unescaped line endings. An ordinary string
  may continue across a backslash followed by a line ending; the backslash,
  ending, and immediately following spaces and tabs are removed.
- Ordinary character and string literals support quote and backslash escapes,
  `\a`, `\b`, `\e`, `\f`, `\n`, `\r`, `\t`, `\v`, `\cX`, `\x{hex}`, and
  Unicode 18 character names and official aliases via `\N{name}`. Unknown or
  malformed escapes are errors. Named sequences and `\N{U+...}` are not
  supported.
- Raw strings have the form `` `TAG"content"TAG` ``. `TAG` is zero or more
  ASCII letters, digits, or underscores, with no length limit. Raw strings
  can span lines; recognized line endings in their values become LF. Global
  Unicode escapes still apply, but other backslashes are literal. String
  content, including raw-string content, is NFC-normalized as above.

## Numeric literals

- Integers are unmarked decimal, prefixed with `0b`, `0o`, `0d`, or `0x`
  (prefix letters may be either case), or written `base#number`. Bases are
  2 through 36; radix digits use ASCII `0`–`9` and case-insensitive `A`–`Z`.
  Unmarked leading zeros remain decimal. A single underscore may separate
  digits, but not occur at a component edge or doubled.
- Decimal floats support decimal points and `e`/`E` exponents. Hexadecimal
  floats use `0x` and require a `p`/`P` binary exponent. Leading `+` and `-`
  are operators; an exponent may contain its own sign. IEEE 754-2019
  (ISO/IEC 60559:2020) is the selected floating-point reference.
- A numeric suffix is `#` followed by one or more ASCII letters or digits,
  case-insensitively. It cannot be empty or contain underscores. For an
  unmarked decimal integer whose value is 2–36, the first `#` selects radix
  notation and a further `#` introduces the suffix; `0d` forces decimal
  interpretation.
- Integers and floats use one unified numeric candidate, matched before
  classification and validation. Invalid or incomplete candidates are
  diagnosed without falling back to a shorter valid token. Directly touching
  identifier/number token runs form one error operand.

## Expressions, delimiters, and operators

- The source is treated as an operand/operator sequence. Insert only the
  implicit elements needed for alternation: `APPLY` between adjacent operands
  and `EMPTY` between adjacent operators. Prefix and postfix forms use `EMPTY`
  for the missing operand. Whether such a form is semantically legal is not a
  parsing decision.
- Parentheses group expressions, braces define blocks/scopes, and square
  brackets delimit template parameters and arguments. Each matched pair
  encloses an operator tree and acts as one operand outside it. Empty groups
  contain `EMPTY`; mismatched delimiters are errors and missing closers at EOF
  are diagnosed.
- Newlines do not insert semicolons. `;` sequences expressions left-to-right
  and is the loosest operator. `,` forms a list whose expressions may, but
  need not, be evaluated in parallel.
- Binding levels, tightest to loosest:

  | Level | Operators                                      | Associativity   |
  | ----- | ---------------------------------------------- | --------------- |
  | 1     | `#`                                            | Non-associative |
  | 2     | `.`                                            | Left            |
  | 3     | `->`                                           | Non-associative |
  | 4     | implicit `APPLY`                               | Left            |
  | 5     | `@`                                            | Left            |
  | 6     | `!`, `++`, `--`, `~`                           | Non-associative |
  | 7     | `**`                                           | Right           |
  | 8     | `*`, `/`, `%`                                  | Left            |
  | 9     | `+`, `-`                                       | Left            |
  | 10    | `<<`, `>>`                                     | Left            |
  | 11–13 | `&`; `^`; `\|`                                 | Left            |
  | 14–17 | `<`, `<=`, `>`, `>=`; `==`, `!=`; `&&`; `\|\|` | Left            |
  | 18    | `<-`                                           | Non-associative |
  | 19    | `?`                                            | Right           |
  | 20    | `:`, `::`                                      | Right           |
  | 21    | `=`, `:=`, `::=`, compound assignments         | Right           |
  | 22    | `...`                                          | Non-associative |
  | 23    | `,`                                            | Left            |
  | 24    | `;`                                            | Left            |

- Operators at a shared level share its associativity. Ungrouped chains of
  non-associative operators are rejected. The conditional then-branch requires
  parentheses when it contains another conditional.
- `@` applies a right-side attribute function to the left expression. It is
  left-associative between `APPLY` and `!`; `@ #name` with no left operand
  defines an attribute function.
- `...` is prefix spread: it has an implicit `EMPTY` left operand and a
  required right operand. Its legal semantic contexts are not defined here.
- `#name` is the required left operand for the binding meanings of `:`
  (constant), `:=` (variable), and `::=` (type). `:` also separates
  conditional arms. `::` is reserved, parses as an operator, and has no valid
  operands. Attribute-function parsing is generic; semantic validation and
  execution are not implemented by the frontend.

## Declarations, types, and name resolution

- The selected declaration model is name-first: `#NAME : ...` binds a
  constant, `#NAME := ...` a variable, and `#NAME ::= ...` a type.
  Square brackets delimit template parameters and arguments. Function
  expressions use `{ BODY }`; function types use
  `(INPARAMS) -> (OUTPARAMS)`.
- The language is statically typed. Types may be explicit or inferred.
  Operations are allowed only when their safety can be proven; otherwise they
  are rejected.
- Lookup searches predefined, imported, and block-related namespaces,
  preferring the closest namespace. Same-named functions form an overload
  group only through an explicit overload declaration. Resolution uses type
  compatibility, prefers identical types, and succeeds only when exactly one
  candidate remains.

## Values and object model

- The language distinguishes value (flat) types and reference types. A
  reference value is an implicit pointer-like value identifying a variable.
  Flat values have their exact declared type and are destroyed when they leave
  scope. Reference values behave as if garbage-collected; lifetime-based
  optimizations are allowed only when they preserve that behavior.
- Modules are classes. Packages contain modules and expose one or more
  interfaces. The selected model includes classes with fields, methods,
  constructors, modifiers, nested classes/interfaces, optional superclass,
  interfaces, and type parameters. Parameterizations have distinct class
  objects, created when first needed.
- The model includes `Object` as a primitive reference type; constructed
  reference types may be parameterized. Mixins are not derived from `Object`
  and are not independently instantiable. Flat/value types include primitive
  integer, floating-point, and character types, plus enums (including
  boolean), subranges, sets of subranges, fixed-index arrays, and structs.
- Collections of fields identified by names or indices are required.
  Multiple parameters and multiple return values are each modeled logically
  as one temporary collection.
- Proper tail calls are a semantic guarantee, and continuations are required
  language/runtime capabilities.

## Packages and manifests

- A package is a directory containing source files and possibly subpackages.
  Its `rootpackage.json5` lists its canonical URL (an absolute directory URL or
  `"."`), required version, immediate subpackages, imports, and export source.
  Each subpackage has its own `subpackage.json5` listing its immediate
  subpackages and export source; it has no canonical URL or import list.
- The root version is a complete SemVer 2.0.0 string. Subpackage versions are
  optional and, when present, use the same syntax. No further relationship to
  the root version or other subpackage-version behavior is specified.
- Root and subpackage manifests may contain descriptive metadata, without
  shorthand forms: `description`, `keywords`, `author`, `contributors`,
  `maintainers`, `copyright`, `license`, `homepage`, `bugs`, `repository`,
  and `funding`. Their field shapes are specified in
  [Language Design](./Language-Design.md#descriptive-metadata). Initial
  validation may check only readily verifiable constraints and must not be
  presented as a complete conformance check.
- Metadata arrays may be empty and contain duplicates. Metadata URIs use
  RFC 3986 URI syntax with a scheme and may include fragments; email addresses
  use the ASCII RFC 5321 mailbox grammar.
- The `license` field permits SPDX 2.3.1 expressions using License List
  3.29.0, excluding `LicenseRef` references; `UNLICENSED`; or
  `SEE LICENSE IN <filename>`. The latter names an existing regular file in
  the manifest's directory, using the filename constraints in
  [Language Design](./Language-Design.md#approved-metadata-refinements).
- Whenever NewLang tools package files together as a bundle, use the
  OpenDocument Format (ODF) standard. This is a bundle/container choice, not a
  replacement for the JSON5 package manifests. The exact ODF version/profile,
  conformance requirements, and file-type detection expectations remain open.
- Root-package imports map internal package identifiers to `nlimport:` or
  `file:` URIs; subpackages share those imports. An `nlimport:` URI names a
  registry as host and a package as path, with a version specification in a
  query parameter. Version specifications are to work much like JavaScript
  `package.json` dependency version specifications. A user-level configuration
  file supplies the information needed to find packages for registry URIs.
  Repository configuration may be layered like npm: project, per-user, global,
  and compiler/built-in defaults. Each level uses one JSON5 file named
  `newlang.json5`. Platform-preferred locations apply: on Linux, per-user
  `$XDG_CONFIG_HOME/newlang/newlang.json5` (or `~/.config/newlang/newlang.json5`
  if unset), and global `/etc/newlang/newlang.json5`; exact macOS/Windows
  locations and merge rules remain open.
- `packagemap.json` maps local package names to objects containing their local
  directory as a `file:` URI and is needed for every root package. The package
  manager may store other internal information there. An import already using
  a `file:` URI supplies its location directly.
- Export-file paths use URL paths relative to their own manifest and must stay
  within its directory tree.
- Each subpackage list is complete for its immediate children, and the tree is
  traversed recursively. Sibling names must be unique under a
  case-insensitive comparison; the exact Unicode comparison rule remains
  unsettled. Subpackage exports are package-local unless re-exported by the
  root.
- Manifest validation must report malformed or duplicate JSON fields, unknown
  or wrongly typed fields, invalid paths or names, missing listed files, and
  unresolved imports. A manifest editing tool (or compiler-equivalent
  functionality) and package retrieval from a URL are required.

### Manifest examples

These examples show the selected manifest shapes. `exports.nl` is illustrative;
it does not select a source-file extension.

Root `rootpackage.json5`:

```json5
{
  canonicalUrl: "https://example.org/packages/demo/",
  version: "1.2.3",
  subpackages: ["text", "math"],
  imports: {
    collections: "file:///opt/language/collections",
    graphics: "file:///opt/language/graphics",
  },
  exportFile: "exports.nl",
}
```

Subpackage `text/subpackage.json5`:

```json5
{
  version: "0.4.0",
  subpackages: ["format"],
  exportFile: "exports.nl",
}
```

Leaf `text/format/subpackage.json5`:

```json5
{
  subpackages: [],
  exportFile: "exports.nl",
}
```

The example versions do not imply a relationship between package and
subpackage versions. For a local-only root, `canonicalUrl` may instead be
`"."`. The subpackage lists name immediate children, so the complete example
tree is:

```text
demo/
  rootpackage.json5
  exports.nl
  text/
    subpackage.json5
    exports.nl
    format/
      subpackage.json5
      exports.nl
  math/
    subpackage.json5
    exports.nl
```
