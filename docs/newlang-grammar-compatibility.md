# Current proposal grammars and frontend compatibility

Assessment date: 2026-12-23, with the DEC-096 parser update noted below
(2026-12-24) and the DEC-104 operator update (2026-12-27). This report
reassesses the user-selected
[compilation-unit proposal](../Proposals/cu_files.ye) together with the
[Java-type proposal](../Proposals/javatypes.ye) against the current TypeScript
frontend and approved decisions in the [Language Design](./design-research/Language-Design.md).
The pair is the current source for future language-form design (SEM-004/KP-143);
that selection does **not** approve every production or authorize semantic
analysis. The former [newlang.ye](../Proposals/newlang.ye) report is not evidence
about these inputs. Old measurements and probe conclusions are not carried
forward unless restated and rechecked here.

**DEC-096 update:** The name-declaration marker is now `#name`, retaining the
former tightest non-associative precedence. Numeric radix/suffix interpretation
of `#` is unchanged; an unconsumed `#` after a numeric candidate is now an
operator. The lexer/parser change has focused regression tests; this update
does not rerun the 14 historical proposal probes.

**DEC-104 update:** `@` is now a left-associative attribute-application
operator between `APPLY` and `!`. Java annotation productions and semantic
validation remain unapproved; the generic parser treats `@Ann` as an
attribute-application tree with an implicit `EMPTY` left operand.

## Bottom line

The proposals provide a broad, Java-shaped inventory for compilation-unit,
class/interface, statement, expression, and type forms. Their vocabulary is
mostly tokenizable by the existing lexer, and representative source snippets
usually produce a generic CST with `status: complete`. That is only structural
acceptance: the frontend does not recognize these grammar productions, reserve
their words, validate Java grammar, or perform semantic checks.

The current parser is intentionally a generic operator/operand parser. Its
binary CST, implicit `APPLY`/`EMPTY`, and delimiter groups can preserve and
organize source for later semantic interpretation; it does not build Java
declaration, statement, type, or expression nodes. Several proposal forms
therefore have different trees from their Java grammar intent. Others conflict
with approved NewLang decisions: notably type-first declarations, angle
templates, Java lambda body binding, Java `::` method references, unary
grammar, semicolon terminators, and array indexing assumptions.

There are also concrete source-completeness issues: three `cu_` nonterminals
are undefined; Java's unprefixed `ImportDeclaration` has no exact definition
in the pair, despite a prefixed `cu_ImportDeclaration`; `Identifier` and
`Literal` are external lexical categories rather than productions; and the
goal markers and unsigned shifts are not each one current lexer token. The pair
is an informative design source, not a directly executable
grammar or a specification of all accepted NewLang source.

## Scope and evidence

The comparison used the complete two source files, the current parser and
lexer, the public parse API, and approved decisions in Language Design. The
frontend's parser implementation documents its boundary: no keyword- or
construct-specific grammar or semantic legality checks. Therefore:

- “Tokenizes” and “one token” below are lexical statements only.
- “Complete” is the parser's generic status, not acceptance by either proposal,
  semantic legality, or Java compatibility.
- A mismatch describes the actual current CST relative to the source proposal's
  apparent Java-shaped intent; it is not automatically a parser defect.
- Only the exact probes listed below were run. They are representative, not an
  exhaustive conformance suite.

The probe tree notation uses `(operator left right)`, `APPLY` for implicit
application, `group(...)` for one complete delimiter-group operand, and
`EMPTY` for an inserted empty operand. Diagnostics are listed by code; an empty
list means no parser/lexer diagnostic was returned for that probe. This
measurement does not imply semantic acceptance.

## Source inventory and completeness

| Measurement                                         |    Result | Interpretation                                                                                        |
| --------------------------------------------------- | --------: | ----------------------------------------------------------------------------------------------------- |
| `cu_files.ye` production definitions                |        32 | Includes its explicit `cu_CompilationUnit` goal production.                                           |
| `javatypes.ye` production definitions               |       198 | Includes the post-`%%` type productions.                                                              |
| Combined definitions / distinct defined names       | 230 / 230 | No exact duplicate production name across the pair.                                                   |
| Distinct quoted terminal spellings                  |       107 | Includes the three pseudo-goal markers.                                                               |
| Quoted spellings lexed as one diagnostic-free token |   102/107 | Rechecked 2026-12-24 after DEC-095 implementation; this is lexical coverage, not grammar recognition. |
| Fresh parse probes                                  |        14 | The selected cases and actual results are recorded below.                                             |
| Probe status complete / error                       |    13 / 1 | The one error is the unparenthesized arrow chain.                                                     |

These are source-text counts, not measures of language coverage. Productions
are recursive and overlap, and there is no evidence that all intended grammar
rules have been specified or validated by a grammar compiler.

### Undefined and external names

Cross-file comparison finds six unquoted names used as production references
without an exact production definition in the pair:

| Name                  | Finding                                                                                                                                                               |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cu_Derivation`       | Referenced by the custom range/set/array/struct/enum forms; undefined.                                                                                                |
| `cu_Lambda`           | Required by `cu_ArrayDeclaration`; undefined.                                                                                                                         |
| `cu_MixInDeclaration` | Referenced by `cu_ReferenceTypeDeclaration`; undefined.                                                                                                               |
| `ImportDeclaration`   | Referenced in Java `ClassBodyDeclaration`; the pair defines `cu_ImportDeclaration`, not this exact unprefixed name. An intended alias is plausible but is not stated. |
| `Identifier`          | Used as a lexical category; no production definition.                                                                                                                 |
| `Literal`             | Used as a lexical category; no production definition.                                                                                                                 |

The frontend does provide identifier and literal tokens, but that does not
define the proposal's grammar categories or settle whether their allowed
spellings exactly match the frontend's Unicode, numeric, character, string, and
raw-string rules. `Identifier` and `Literal` are therefore external-category
dependencies, not silently counted as grammar productions. No other unquoted
production references remain undefined after comparing both files.

There is a `%%` at the beginning of `cu_files.ye` and another at line 931 of
`javatypes.ye`, before the §4 type productions. No grammar tool or dialect
contract for this combined layout was found or run; do not assume these
separators make the pair executable as yacc input.

One visible production-shape concern is `ArrayInitializer` at
`javatypes.ye:401`: it is written as `{ [ VariableInitializerList ] [ ',' ] }`,
with unquoted braces, while source delimiters elsewhere are quoted. As written
in the file's EBNF-like notation, those braces express repetition rather than
explicit source brace terminals. A Java-style braced initializer should not be
claimed from that rule without clarification or correction.

### Quoted terminals versus lexer tokens

The `...` spelling now lexes as one operator token under DEC-095. The five
quoted spellings that still do not lex as one diagnostic-free token are:

| Proposal spelling   | Approved status   | Current lexer output | Consequence                                                                              |
| ------------------- | ----------------- | -------------------- | ---------------------------------------------------------------------------------------- |
| `=I=`, `=E=`, `=M=` | Rejected/excluded | `=`, identifier, `=` | These pseudo-goal selectors are excluded; DEC-094 governs package configuration instead. |
| `>>>`               | Rejected/excluded | `>>`, `>`            | Java unsigned right shift is not selected or one operator token.                         |
| `>>>=`              | Rejected/excluded | `>>`, `>=`           | Java unsigned-shift assignment is excluded and not one operator token.                   |

DEC-095 implements prefix spread's lexer token and generic CST binding, but
does not select ellipsis in the proposal's range or Java varargs productions.

The quoted-spelling count is based on single-quoted terminal literals found
outside comments, not a raw quote search across source text. The
comment-aware extraction and lexer check are reproducible with the command in
“Verification commands” below; it skips both block and line comments (the
current proposals use block comments, with reference URLs inside them). Each
distinct extracted spelling is passed on its own as UTF-8 input to `lexCore`;
the 102 count requires zero diagnostics, exactly one token item, and that
token's spelling to equal the extracted spelling.

Other terminals, including Java-like words such as `class`, `return`, and
`instanceof`, are lexed as ordinary identifier tokens rather than reserved
keyword tokens. This is intentional for the generic frontend and is not
evidence that a construct recognizer accepts those forms.

## Compatibility with approved decisions

Selection of the pair as a source for future design does not itself approve
individual productions. DEC-019 approves broad object-model elements (including modules-as-classes,
classes, inheritance/interfaces, flat/value and reference types, and mixins),
but not each source form. DEC-076 selects the operator/operand model for all
language syntax and says no construct-specific parser productions are needed;
DEC-053 places predefined-identifier recognition in semantic analysis.
Consequently, a future design may define semantic meanings for generic trees,
but the proposals' grammar productions do not add Java grammar behavior to the
parser.

| Proposal area                                                 | Current frontend and approved-rule assessment                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Package/import/export files and `cu_CompilationUnit`          | Generic identifier/application/operator trees are available, but `=I=`, `=E=`, `=M=` are split tokens. DEC-094 selects package manifests for package configuration; DEC-103 specifies JSON5 `rootpackage.json5` and `subpackage.json5` formats. The proposal's package-path configuration is not an approved replacement. Export-source declaration syntax remains open. `package` and `import` may be semantic heads, not parser keywords. |
| Type-first fields, constants, typedefs, methods, constructors | The parser can retain the words, groups, assignments, and sequences but does not bind type/name/declarator roles. Java type-first declarations do not match DEC-011/052/096's name-first binding with a `#name` left operand. Multi-declarator type propagation and Java modifier/signature rules are not approved behavior.                                                                                                                |
| Classes, interfaces, structs, enums and modifiers             | These forms are relevant to the approved broad model in DEC-019, but the exact Java-shaped syntax and meanings remain unapproved. The frontend produces generic application and brace-group trees, not declaration nodes or scopes with Java member categories. Class definitions and inheritance forms need mapping into approved bindings/semantics, not assumed acceptance.                                                              |
| Java type parameters and arguments                            | The proposal uses `<...>`, but DEC-011/063 selects `[...]` for templates. The current lexer treats `<` and `>` as operators; nested closing `>>` is one shift token. Do not reinterpret comparison/shift trees as Java generics. Bounds, wildcards, and diamond syntax are not selected.                                                                                                                                                    |
| Arrays, dimensions, and indexing                              | Square brackets form generic delimiter groups and are assigned template roles by DEC-011/063. The parser sees `a[i]` as application to a group, not a dedicated indexing node. No array-indexing meaning or precedence is established by that tree. Java dimension and initializer syntax is not reproduced by the generic parser.                                                                                                          |
| Annotations                                                   | This assessment predates DEC-104. `@Ann` now parses as a generic attribute-application tree, but Java annotation declarations and `@interface` are not approved or implemented by virtue of that tree.                                                                                                                                                                                                                                                                                    |
| Java lambdas and function arrows                              | DEC-037/066 selects non-associative `->`; the approved uses include function types and definitions, with additional details open. Java's expression-bodied lambda does not bind its right-hand expression as the proposal intends. A Java-style nested unparenthesized lambda chain is rejected by the current parser.                                                                                                                      |
| `::` method references                                        | The current parser builds a `::` binary operator tree, but DEC-050/074 reserves `::` with no valid operands; semantic analysis is to diagnose its use. A syntactically complete tree is not a valid method-reference meaning.                                                                                                                                                                                                               |
| Java unary and postfix expressions                            | DEC-010/073 represents prefix/postfix uses through ordinary operators and `EMPTY`, not recursive Java unary productions. Current binding deliberately retains the unusual tree for `a * -b` (DEC-065). Java unary grammar is not matched by accepting its tokens.                                                                                                                                                                           |
| Java operator precedence and `instanceof`                     | The Java grammar's ordering is not the approved operator table (DEC-022/066/093/096); a predefined identifier such as `instanceof` is not an infix operator in the current parser. The examples below show actual tree differences.                                                                                                                                                                                                         |
| Statements and terminators                                    | `;` is a left-associative sequencing operator, not a required statement terminator (DEC-051/064/066); newlines are whitespace and there is no automatic semicolon insertion (DEC-037). A bare construct head plus groups can be recognized semantically if a future design specifies the exact shape and extent. The parser does not perform Java statement matching, dangling-`else` attachment, or switch/loop/try grammar.               |
| Java expression list and control forms                        | Parentheses, braces, commas, and semicolons are retained as groups/operators. This permits later interpretation of selected braced forms, but does not establish Java's parameter/argument distinction, statement boundaries, catch rules, or evaluation semantics.                                                                                                                                                                         |

## Crosswalk from the former SEM-003 adaptation

SEM-003 in Language Design is explicitly a **tentative adaptation of the
former `newlang.ye` source**, not an adaptation of this replacement pair.
Its exact-tree probes likewise tested the former-source adaptation. The table
below is a new, source-name-level comparison made for this report: it identifies
replacement productions that correspond to old SEM-003 inventory rows and
notes where the relation is partial, renamed, missing, or excluded. “Present”
means only that a similarly named production exists in the replacement files;
it does not refresh SEM-003's proposed CST pattern, approval status, or
semantic behavior.

| Former SEM-003 inventory row                                                                                                                                                                                         | Corresponding replacement productions                                                                                                                                                                                                           | Crosswalk finding                                                                                                                                                                                                                                                                 |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Identifier`, `Literal`, `PackageName`, `SubPackageName`, `SimpleTypeName`, `MethodName`                                                                                                                             | `cu_PackageName`, `cu_SubPackageName`; `SimpleTypeName`, `MethodName`; `Identifier`, `Literal`                                                                                                                                                  | Partial. `Identifier` and `Literal` remain external lexical categories, not grammar definitions. The package-name productions are now `cu_`-prefixed.                                                                                                                             |
| `Name`, `ModuleName`, `TypeName`, `PackageOrTypeName`, `ExpressionName`, `AmbiguousName`                                                                                                                             | `cu_Name`, `cu_ModuleName`; `TypeName`, `PackageOrTypeName`, `ExpressionName`, `AmbiguousName`                                                                                                                                                  | Corresponding name productions exist, but the package/module names are `cu_`-prefixed and their source forms are not thereby approved.                                                                                                                                            |
| `ContextDeclaration`                                                                                                                                                                                                 | `cu_ContextDeclaration`                                                                                                                                                                                                                         | Corresponding production exists under the `cu_` prefix. Its `package ...;` source header is not package-manifest syntax or a resolved manifest/header contract.                                                                                                                   |
| `ImportDeclaration`                                                                                                                                                                                                  | `cu_ImportDeclaration`; Java `ClassBodyDeclaration` still refers to unprefixed `ImportDeclaration`                                                                                                                                              | Changed/mismatched name. The replacement does not define an exact unprefixed `ImportDeclaration` production; do not silently alias it. The import adaptation also remains subject to DEC-094 and unresolved namespace/visibility rules.                                           |
| `ModuleDeclarationFile`, `DeclarationList`, `BlockStatements`, `BlockStatement`, `ClassBody`, `InterfaceBody`, `Block`                                                                                               | `cu_ModuleDeclarationFile`, `cu_DeclarationList`; `BlockStatements`, `BlockStatement`, `ClassBody`, `InterfaceBody`, `Block`                                                                                                                    | Partial. Most Java body productions remain present; only the compilation-unit declaration forms are prefixed. Their shared semicolon-separated interpretation is still SEM-003's tentative convention, not a production equivalence or approval.                                  |
| Field/declarator rows: `FieldOrConstantDeclaration`, `FieldDeclaration`, `ConstantDeclaration`, `LocalVariableDeclaration`, `LocalVariableDeclarationStatement`, `VariableDeclarator`, `VariableDeclaratorId`        | `cu_FieldOrConstantDeclaration`, `cu_VariableDeclaratorList`, `cu_VariableDeclarator`; `FieldDeclaration`, `ConstantDeclaration`, `LocalVariableDeclaration`, `LocalVariableDeclarationStatement`, `VariableDeclarator`, `VariableDeclaratorId` | Partial. Replacement rules exist in both the prefixed custom section and Java-shaped section, but they retain type-first declarators and Java list/member structure. SEM-003's one-name-at-a-time `@N :` / `@N :=` mapping is not stated by those productions.                    |
| `TypeDeclaration`                                                                                                                                                                                                    | `cu_TypeDeclaration`                                                                                                                                                                                                                            | Same concept name with `cu_` prefix and a `typedef` production. SEM-003's name-first `@N ::= T` form is an adaptation, not the replacement rule's literal syntax.                                                                                                                 |
| General type rows (`Type`, `BasicType`, `UnannType`, primitive/reference/class/interface/type-variable families)                                                                                                     | `cu_Type`, `cu_BasicType`, `cu_ValueTypeDeclaration`, `cu_ReferenceTypeDeclaration`; Java `Type`, `UnannType`, `PrimitiveType`, `ReferenceType`, `ClassType`, `InterfaceType`, `TypeVariable`, related productions                              | Broad overlap, not equivalence. There are parallel custom and Java-shaped type families. No replacement production implements SEM-003's claim that all types are generic expressions interpreted by lookup. Java primitive spellings and exact type meanings remain open.         |
| `ValueTypeDeclaration`, `ComposedTypeDeclaration`, `StructDeclaration`                                                                                                                                               | `cu_ValueTypeDeclaration`, `cu_ComposedTypeDeclaration`, `cu_StructDeclaration`                                                                                                                                                                 | Direct name-family correspondence in `cu_files.ye`; `cu_StructDeclaration` still references undefined `cu_Derivation`. SEM-003's minimal `@N ::= struct { B }` form is not asserted by the replacement grammar.                                                                   |
| `OrdinalTypeDeclaration`, `EnumDeclaration`, `EnumDeclaratorList`, `EnumDeclarator`                                                                                                                                  | `cu_OrdinalTypeDeclaration`, `cu_EnumDeclaration`, `cu_EnumDeclaratorList`, `cu_EnumDeclarator`; Java `EnumDeclaration`, `EnumBody`, `EnumConstantList`, `EnumConstant`                                                                         | Partial, with two distinct enum families: custom `cu_` rules and Java enum rules. Do not select or merge them based on the old crosswalk. The Java-shaped enum path is reachable through `ClassDeclaration`; custom enum still references undefined `cu_Derivation`.              |
| `SetDeclaration`                                                                                                                                                                                                     | `cu_SetDeclaration`                                                                                                                                                                                                                             | Direct name-family correspondence; the source rule still references undefined `cu_Derivation`. Its type/body restriction and the SEM-003 singleton-scope interpretation are not settled by name correspondence.                                                                   |
| `ReferenceTypeDeclaration`, `ClassDeclaration`, `NormalClassDeclaration`                                                                                                                                             | `cu_ReferenceTypeDeclaration`; Java `ClassDeclaration`, `NormalClassDeclaration`, `ClassBody`                                                                                                                                                   | Partial. A class family exists, but the reference-type custom production also references undefined `cu_MixInDeclaration`. Java class declarations place `class` before the name and allow modifiers and inheritance, unlike SEM-003's minimal bound class form.                   |
| `InterfaceDeclaration`, `NormalInterfaceDeclaration`, `InterfaceMemberDeclaration`                                                                                                                                   | `InterfaceDeclaration`, `NormalInterfaceDeclaration`, `InterfaceMemberDeclaration`, `InterfaceBody`                                                                                                                                             | Corresponding Java-shaped productions exist. They do not encode SEM-003's proposed name-first interface binding/member forms.                                                                                                                                                     |
| `TypeParameters`, `TypeParameterList`, `TypeParameter`, `TypeArguments`, `TypeArgumentList`, `TypeArgument`                                                                                                          | Same-named Java productions                                                                                                                                                                                                                     | Direct name correspondence only. They still use angle brackets, bounds, wildcard rules, and Java type structure, whereas the approved template delimiters are square brackets and SEM-003's adapted subset excluded those Java forms.                                             |
| Result/parameter rows (`Result`, `MethodHeader`, `FormalParameterList`, `FormalParameters`, `FormalParameter`, `LastFormalParameter`, `InferredFormalParameterList`, `ArgumentList`)                                 | Same-named Java productions                                                                                                                                                                                                                     | Corresponding productions exist, including Java varargs and receiver rules. The SEM-003 name-first parameter and function-type patterns are not replacements stated in this grammar; varargs remain subject to the split `...` token and exclusion.                               |
| `MethodDeclaration`, `MethodDeclarator`, `MethodBody`, `InterfaceMethodDeclaration`, `LambdaBody`                                                                                                                    | Same-named Java productions                                                                                                                                                                                                                     | Corresponding productions exist, but are Java method headers and Java lambda-body alternatives. SEM-003's `{ B }` function value and its exclusions of Java expression-bodied lambdas/method forms are not stated by these rules.                                                 |
| Invocation/primary rows (`MethodInvocation`, `Primary`, `PrimaryNoNewArray`, `PostfixExpression`)                                                                                                                    | Same-named Java productions                                                                                                                                                                                                                     | Corresponding productions exist. Their Java alternatives include constructs explicitly excluded by SEM-003 (such as `new`, array access and method references); the limited `APPLY` patterns in SEM-003 are a selected subset, not the full replacement rule.                     |
| `FieldAccess`                                                                                                                                                                                                        | `FieldAccess`                                                                                                                                                                                                                                   | Same-named production exists. SEM-003's requirement to group a call result before member access is a CST-compatibility constraint, not a changed production in the replacement grammar.                                                                                           |
| Assignment/expression rows (`Expression`, `AssignmentExpression`, `LeftHandSide`, `Assignment`, `AssignmentOperator`, `StatementExpression`, `ExpressionStatement`, `StatementExpressionList`, `ConstantExpression`) | Same-named Java productions                                                                                                                                                                                                                     | Corresponding Java-shaped productions exist, but include Java grammar concepts and assignment operators not all selected for the language. In particular, `>>>=` remains split lexically and excluded; current generic precedence, not Java grammar precedence, controls the CST. |
| Binary operator hierarchy rows                                                                                                                                                                                       | `ConditionalOrExpression`, `ConditionalAndExpression`, `InclusiveOrExpression`, `ExclusiveOrExpression`, `AndExpression`, `EqualityExpression`, `RelationalExpression`, `ShiftExpression`, `AdditiveExpression`, `MultiplicativeExpression`     | Corresponding production names exist. Their Java operator grouping, `instanceof`, and unsigned-shift alternatives do not supersede approved NewLang binding or the replacement pair's status as proposal material.                                                                |
| `ConditionalExpression`                                                                                                                                                                                              | `ConditionalExpression`                                                                                                                                                                                                                         | Same-named production exists. DEC-056's explicit grouping requirement for a nested then-conditional remains the approved NewLang rule; Java's recursive grammar is not a precedence change.                                                                                       |
| `EmptyStatement`                                                                                                                                                                                                     | `EmptyStatement`                                                                                                                                                                                                                                | Same-named production exists. SEM-003's interpretation of a final sequence `EMPTY` is its proposed recognizer convention, not a distinct parser node or approved statement rule.                                                                                                  |
| `IfThenStatement`, `IfThenElseStatement`, `IfThenElseStatementNoShortIf`, `WhileStatement`, `WhileStatementNoShortIf`                                                                                                | Same-named Java productions                                                                                                                                                                                                                     | Corresponding productions exist, including unbraced/dangling-else grammar. SEM-003 deliberately proposed only bounded braced forms; this crosswalk does not broaden that tentative subset.                                                                                        |
| `BasicForStatement`, `BasicForStatementNoShortIf`, `ForInit`, `ForUpdate`                                                                                                                                            | Same-named Java productions                                                                                                                                                                                                                     | Corresponding basic-for productions exist. The SEM-003 three-slot header shape is not a validated CST mapping for every grammar alternative. The Java enhanced-for productions are a separate exclusion.                                                                          |
| `ReturnStatement`, `ThrowStatement`, `BreakStatement`, `ContinueStatement`                                                                                                                                           | Same-named Java productions                                                                                                                                                                                                                     | Corresponding productions exist. Grouping `return`/`throw` operands to bound their extent and excluding labels are SEM-003 constraints; the Java rules themselves do not establish those CST boundaries.                                                                          |
| `TryStatement`, `Catches`, `CatchClause`, `Finally`                                                                                                                                                                  | Same-named Java productions                                                                                                                                                                                                                     | Corresponding rules exist, but Java try-with-resources and broader catch forms are also present. SEM-003 proposed a restricted braced subset; caught-value binding and exception semantics remain unresolved.                                                                     |

### SEM-003 exclusions against the replacement sources

“Excluded” here means excluded by the old tentative SEM-003 subset, not
necessarily absent from the replacement source. The distinction matters:

| Former SEM-003 excluded area                                                                                                          | Replacement-source status                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Compilation goal markers and package-file configuration                                                                               | `cu_CompilationUnit` still defines `=I=`, `=E=`, and `=M=`; they still split into ordinary tokens. `cu_PackageImportsFile`, `cu_RemotePackageDef`, and `cu_PackageExportsFile` are present, but DEC-094 governs package configuration. No `PackageInterfaceFile` production exists in the replacement pair; exports are named differently and their source syntax remains open. |
| Java type-first declarations, multi-declarator propagation, modifiers/annotations, constructors, `super`/`new`, inheritance, `throws` | These Java-shaped productions remain in `javatypes.ye`; their presence does not undo SEM-003's exclusions or satisfy the approved name-first binding model.                                                                                                                                                                                                                     |
| Derivation, mixins, subranges, arrays                                                                                                 | `cu_SubrangeDeclaration` and `cu_ArrayDeclaration` are present but excluded from SEM-003's adapted subset. `cu_Derivation`, `cu_MixInDeclaration`, and `cu_Lambda` are still undefined. Java array creation/access/dimensions/initializer productions are present but not adapted; `ArrayInitializer` has the unquoted-brace issue noted above.                                 |
| Bounds/wildcards/diamond, receiver parameters, varargs                                                                                | Java productions for bounds, wildcards, diamond and receiver parameters are present, but not adapted. Varargs uses quoted `...`, which the frontend splits into three dots.                                                                                                                                                                                                     |
| Java expression-bodied lambdas, casts, method references, recursive unary/postfix grammar, unsigned shifts, `instanceof`              | The replacement includes `LambdaExpression`, `CastExpression`, `MethodReference`, unary/postfix productions and `instanceof`; they remain excluded or incompatible with approved NewLang rules. `>>>`/`>>>=` are split by the lexer. In particular, the presence of `MethodReference` does not override DEC-074's reserved `::`.                                                |
| Unbraced statements, labeled transfers, `assert`, switch, do/while, enhanced for, synchronized, catch binding and try-with-resources  | Their Java productions are present (including `LabeledStatement`, `AssertStatement`, `SwitchStatement`, `DoStatement`, `EnhancedForStatement`, `SynchronizedStatement`, `CatchFormalParameter`, and `TryWithResourcesStatement`) but were explicitly outside SEM-003's adapted subset.                                                                                          |

This comparison should be used as a guide to what source material is available
for future analysis, not as an updated SEM-003 specification. No proposed CST
pattern, predefined-identifier list, restriction, or unresolved semantic
question from SEM-003 is newly approved by the name matches above.

## Historical frontend probes (2026-12-23)

These exact inputs and outputs record the built frontend before DEC-096 and
DEC-104.
Every row was checked then for parser status, diagnostic codes, and the shown
tree; the error row was checked for its diagnostic as well. The `@x` binding
row is superseded: current binding syntax uses `#x`, and `@` now has the
attribute-application role. See the DEC-096/104 updates above and KP-154/KP-193
for current behavior.

| Source               | Status / diagnostics                         | Actual tree                                              |
| -------------------- | -------------------------------------------- | -------------------------------------------------------- |
| `@x := 1`            | complete / `[]`                              | `(:= (@ EMPTY x) 1)`                                     |
| `F[T]`               | complete / `[]`                              | `(APPLY F group(T))`                                     |
| `(A) -> (B)`         | complete / `[]`                              | `(-> group(A) group(B))`                                 |
| `if(c){x};`          | complete / `[]`                              | `(; (APPLY (APPLY if group(c)) group(x)) EMPTY)`         |
| `class C { int x; }` | complete / `[]`                              | `(APPLY (APPLY class C) group((; (APPLY int x) EMPTY)))` |
| `f(x).y`             | complete / `[]`                              | `(APPLY f (. group(x) y))`                               |
| `x -> x + 1`         | complete / `[]`                              | `(+ (-> x x) 1)`                                         |
| `a & b == c`         | complete / `[]`                              | `(== (& a b) c)`                                         |
| `a >>> b`            | complete / `[]`                              | `(> (>> a EMPTY) b)`                                     |
| `List<List<T>> x;`   | complete / `[]`                              | `(; (< (< List List) (>> T x)) EMPTY)`                   |
| `a[i]`               | complete / `[]`                              | `(APPLY a group(i))`                                     |
| `return a,b;`        | complete / `[]`                              | `(; (, (APPLY return a) b) EMPTY)`                       |
| `T::f`               | complete / `[]`                              | `(:: T f)`                                               |
| `x -> y -> y`        | error / `["non-associative-operator-chain"]` | `(-> (-> x y) y)`                                        |

Concrete implications:

- In `f(x).y`, the `.` node is outside the `(x)` group but inside the right
  operand subtree of APPLY: `(APPLY f (. group(x) y))`. Since `.` binds tighter
  than APPLY, it forms that right-operand subtree first. Grouping the call
  result, `(f(x)).y`, changes the tree to
  `(. group((APPLY f group(x))) y)`.
- The lambda-intent example `x -> x + 1` is `(+ (-> x x) 1)`, so the body is
  not the `x + 1` expression. `->` chains are non-associative; the ungrouped
  sample is an error, not a successful parse.
- `a & b == c` groups as `(== (& a b) c)`, not Java's `a & (b == c)`.
- `>>>` is two tokens (`>>`, `>`); the resulting completed tree is
  `(> (>> a EMPTY) b)`, not an unsigned shift.
- Nested Java generic syntax is not made into angle-delimited groups:
  `List<List<T>> x;` contains `<` and `>>` operator nodes.
- `return a,b;` applies the identifier `return` to only `a`; comma and
  semicolon remain list/sequence operators. This is not a Java `return`
  statement node consuming the whole comma expression.
- `T::f` gets a generic `::` tree with no parser diagnostic. DEC-074 still
  says the operator has no valid operands and should be diagnosed semantically;
  no semantic analyzer was run.
- The complete `class` and `if` examples show only generic application and
  group/sequence trees. They do not prove these strings meet either proposal's
  production or have legal language meaning.

## Verification commands

The build was run successfully at the assessment date:

```sh
npm run build
```

The following historical assertion-based probe command was run against
`dist/index.js`; it reproduces the pre-DEC-096 table above, including the
then-valid `@x` binding example. Do not treat it as a current conformance
command. It asserted the documented tree for all 14 cases, including the error
case. This is a small selected probe set, not the project's full test suite.

```sh
node --input-type=module <<'NODE'
import assert from "node:assert/strict";
import { SourceInput, parseSource } from "./dist/index.js";
function signature(node) {
  if (node.kind === "binary") {
    const op = node.operator.operatorKind === "apply" ? "APPLY"
      : node.operator.operatorKind === "error" ? "ERROR" : node.operator.token.spelling;
    return `(${op} ${signature(node.left)} ${signature(node.right)})`;
  }
  if (node.kind === "group-expression") return `group(${node.contents.expression ? signature(node.contents.expression) : "PARTIAL"})`;
  if (node.kind === "error-operand") return `ERROR(${node.error.span.start}:${node.error.span.end})`;
  return node.operandKind === "empty" ? "EMPTY" : node.token.spelling;
}
const cases = [
  ["@x := 1", "(:= (@ EMPTY x) 1)", "complete", []],
  ["F[T]", "(APPLY F group(T))", "complete", []],
  ["(A) -> (B)", "(-> group(A) group(B))", "complete", []],
  ["if(c){x};", "(; (APPLY (APPLY if group(c)) group(x)) EMPTY)", "complete", []],
  ["class C { int x; }", "(APPLY (APPLY class C) group((; (APPLY int x) EMPTY)))", "complete", []],
  ["f(x).y", "(APPLY f (. group(x) y))", "complete", []],
  ["x -> x + 1", "(+ (-> x x) 1)", "complete", []],
  ["a & b == c", "(== (& a b) c)", "complete", []],
  ["a >>> b", "(> (>> a EMPTY) b)", "complete", []],
  ["List<List<T>> x;", "(; (< (< List List) (>> T x)) EMPTY)", "complete", []],
  ["a[i]", "(APPLY a group(i))", "complete", []],
  ["return a,b;", "(; (, (APPLY return a) b) EMPTY)", "complete", []],
  ["T::f", "(:: T f)", "complete", []],
  ["x -> y -> y", "(-> (-> x y) y)", "error", ["non-associative-operator-chain"]],
];
for (const [source, expectedTree, expectedStatus, expectedCodes] of cases) {
  const result = parseSource(new SourceInput(new TextEncoder().encode(source)));
  const tree = result.root.expression ? signature(result.root.expression) : null;
  assert.equal(result.status, expectedStatus, source);
  assert.deepEqual(result.diagnostics.map(({ code }) => code), expectedCodes, source);
  assert.equal(tree, expectedTree, source);
  console.log(JSON.stringify({ source, status: result.status, diagnostics: result.diagnostics.map(({ code }) => code), tree }));
}
NODE
```

this command extracts distinct quoted terminals while skipping block- and
line-comment contents, checks each spelling with the current lexer, and asserts
the 107 and 102 totals:

```sh
node --input-type=module <<'NODE'
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { SourceInput, lexCore } from "./dist/index.js";
function quotedTerminalsOutsideComments(text) {
  const terms = new Set();
  for (let i = 0; i < text.length;) {
    if (text.startsWith("/*", i)) {
      const end = text.indexOf("*/", i + 2);
      assert.notEqual(end, -1, "unterminated block comment");
      i = end + 2;
      continue;
    }
    if (text.startsWith("//", i)) {
      const end = text.indexOf("\n", i + 2);
      i = end === -1 ? text.length : end + 1;
      continue;
    }
    if (text[i] === "'") {
      let value = "";
      let j = i + 1;
      while (j < text.length && text[j] !== "'") {
        if (text[j] === "\\" && j + 1 < text.length) {
          value += text[j + 1];
          j += 2;
        } else {
          value += text[j++];
        }
      }
      assert.notEqual(j, text.length, "unterminated quoted terminal");
      terms.add(value);
      i = j + 1;
      continue;
    }
    i++;
  }
  return terms;
}
const terms = new Set();
for (const path of ["Proposals/cu_files.ye", "Proposals/javatypes.ye"]) {
  for (const term of quotedTerminalsOutsideComments(await readFile(path, "utf8"))) terms.add(term);
}
let oneTokenNoDiagnostic = 0;
const split = [];
for (const spelling of terms) {
  const result = lexCore(new SourceInput(new TextEncoder().encode(spelling)));
  const tokens = result.items.filter(item => item.kind === "token");
  if (result.diagnostics.length === 0 && tokens.length === 1 && tokens[0].spelling === spelling) {
    oneTokenNoDiagnostic++;
  } else {
    split.push({ spelling, tokens: tokens.map(token => token.spelling), diagnostics: result.diagnostics.map(({ code }) => code) });
  }
}
assert.equal(terms.size, 107);
assert.equal(oneTokenNoDiagnostic, 102);
console.log(JSON.stringify({ distinctQuotedSpellings: terms.size, oneTokenNoDiagnostic, split }, null, 2));
NODE
```

The 14 parse probes and terminal-count assertions were originally run on
2026-12-23. The one-token count was updated and rechecked on 2026-12-24 after
DEC-095 implementation; the five split spellings are the ones listed above.
That proposal analysis does not claim semantic or grammar-production
recognition.
