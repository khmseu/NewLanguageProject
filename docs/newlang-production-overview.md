# Production overview: replacement source pair

See the [production dependency graph](./newlang-production-dependencies.md).
This inventory recreates the production occurrences in
[`cu_files.ye`](../Proposals/cu_files.ye) followed by
[`javatypes.ye`](../Proposals/javatypes.ye), the replacement grammar sources for
future design work (SEM-004/KP-143). The former `newlang.ye` inventory was a
historical analysis, not an endorsement of that file; this is a new inventory,
not a reclassification of the old source. The source-pair selection approves
neither these exact rules nor an implementation.

## Purpose and status

DEC-019 approves the object model and class-form concepts, including classes
with modifiers, optional type parameters, an optional superclass and implemented
interfaces, and bodies containing fields, methods, constructors and nested
classes or interfaces. This is model-level acceptance, not approval of any
source RHS. The following EBNF is an accepted model-level outline, not a
complete grammar; member signatures and modifier restrictions remain open:

```ebnf
class-declaration =
    [ modifier-list ], "class", identifier,
    [ template-parameters ], [ superclass ], [ implemented-interfaces ],
    class-body ;

template-parameters = "[", template-parameter-list, "]" ;
superclass = "extends", class-type ;
implemented-interfaces =
    "implements", interface-type, { ",", interface-type } ;
class-body =
    "{", { field | method | constructor | nested-class | nested-interface },
    "}" ;
```

DEC-011 selects square brackets for template parameters and
arguments, not the angle-bracket source forms; DEC-076 requires the generic
operator/operand parser model, not construct-specific parser productions.
Package manifests are governed by DEC-094; the proposal is not an approval of
its package-file syntax. See [Language Design](./design-research/Language-Design.md#sem-004--replacement-compilation-unit-and-type-grammar-sources).

SEM-003 is a tentative adaptation of the **former** `newlang.ye` source, not a
mapping of this pair. Its examples and crosswalk have not been revalidated here:
see [SEM-003](./design-research/Language-Design.md#sem-003--first-cst-compatible-adaptation-of-the-proposal-grammar).
The source forms remain proposals to reconcile with approved decisions.

## Status key

- **M — model-level provisional:** The concept overlaps DEC-019's accepted
  object model; the exact RHS, helper rules and detailed syntax are not adopted.
- **O — open:** The source form has not been selected as a language rule.
- **J — not adopted:** The Java-derived form is not adopted merely by appearing
  here. This preserves the prior Java-material disposition by corresponding
  name and unchanged RHS (apart from whitespace), not a fresh compatibility assessment.
- **D — duplicate definition:** More than one occurrence of the exact name is
  in this inventory (KP-141); every occurrence remains separate.
- **U — unreferenced:** No differently named production in this inventory uses
  the name on its RHS (KP-135). Quoted terminals, comments and self-references
  do not count.

## Production inventory

Every definition occurrence is listed, including any identical occurrences,
in source order: first `cu_files.ye`, then `javatypes.ye`, including definitions
after `%%`. This explicit recreation supersedes the former inventory's
source-specific omissions and merger (KP-133, KP-136–137, KP-142). Numbers
are new inventory numbers, not old `newlang.ye` entry numbers. Each block
reproduces the full source production, including its RHS, verbatim.

There are 32 compilation-unit and 198 Java-type occurrences, all with
distinct names; none is marked D. `cu_CompilationUnit` and `Type` are the
only U names.

<!-- markdownlint-disable MD010 -->

### 1. `cu_CompilationUnit` — O / U

[`cu_files.ye`, line 5](../Proposals/cu_files.ye#L5)

**Disposition:** The pseudo-tokens select imports, exports, or a module file; these parser goals are not selected NewLang syntax.

```text
cu_CompilationUnit
:	'=I=' cu_PackageImportsFile
|	'=E=' cu_PackageExportsFile
|	'=M=' cu_ModuleDeclarationFile
;
```

### 2. `cu_PackageName` — O

[`cu_files.ye`, line 13](../Proposals/cu_files.ye#L13)

**Disposition:** The RHS limits a package name to `Identifier`; package naming and manifest interpretation are not settled by this rule.

```text
cu_PackageName
:	Identifier
;
```

### 3. `cu_SubPackageName` — O

[`cu_files.ye`, line 19](../Proposals/cu_files.ye#L19)

**Disposition:** The RHS limits a subpackage name to `Identifier`; namespace and package-name constraints remain open.

```text
cu_SubPackageName
:	Identifier
;
```

### 4. `cu_PackageImportsFile` — O

[`cu_files.ye`, line 26](../Proposals/cu_files.ye#L26)

**Disposition:** The `package` header and repeated remote-package definitions are a proposed file format, not a selected manifest syntax under DEC-094.

```text
cu_PackageImportsFile
:	'package' cu_PackageName { cu_RemotePackageDef }
;
```

### 5. `cu_RemotePackageDef` — O

[`cu_files.ye`, line 32](../Proposals/cu_files.ye#L32)

**Disposition:** The `Identifier Literal` pair does not itself select a manifest field, path format, or retrieval behavior; both names are undefined lexical categories here.

```text
cu_RemotePackageDef
:	Identifier Literal
;
```

### 6. `cu_PackageExportsFile` — O

[`cu_files.ye`, line 40](../Proposals/cu_files.ye#L40)

**Disposition:** The `package ... exports ... ;` file form and its module list have not been selected as export syntax.

```text
cu_PackageExportsFile
:	'package' cu_PackageName 'exports' cu_ModuleName { ',' cu_ModuleName } ';'
;
```

### 7. `cu_ModuleName` — O

[`cu_files.ye`, line 46](../Proposals/cu_files.ye#L46)

**Disposition:** The RHS repeats dotted subpackage names before an identifier; the exact module naming and resolution rules remain open.

```text
cu_ModuleName
:	{ cu_SubPackageName '.' } Identifier
;
```

### 8. `cu_ModuleDeclarationFile` — O

[`cu_files.ye`, line 54](../Proposals/cu_files.ye#L54)

**Disposition:** The context followed by struct declarations proposes a module-file shape; neither this file syntax nor its struct-only restriction is selected.

```text
cu_ModuleDeclarationFile
:	cu_ContextDeclaration { cu_StructDeclaration }
;
```

### 9. `cu_ContextDeclaration` — O

[`cu_files.ye`, line 60](../Proposals/cu_files.ye#L60)

**Disposition:** The `package` declaration and dotted subpackages propose a source-context form; package context and manifest mapping remain open.

```text
cu_ContextDeclaration
:	'package' cu_PackageName { '.' cu_SubPackageName } ';'
;
```

### 10. `cu_Declaration` — O

[`cu_files.ye`, line 68](../Proposals/cu_files.ye#L68)

**Disposition:** A modifier sequence before a basic declaration is proposed; supported modifiers and declaration forms remain open.

```text
cu_Declaration
:	{ cu_Modifier } cu_BasicDeclaration
;
```

### 11. `cu_Modifier` — O

[`cu_files.ye`, line 74](../Proposals/cu_files.ye#L74)

**Disposition:** The list includes Java-like modifiers such as `native` and `strictfp`; it is not an adopted modifier set.

```text
cu_Modifier
:	'abstract'
|	'default'
|	'final'
|	'native'
|	'private'
|	'protected'
|	'public'
|	'static'
|	'strictfp'
|	'synchronized'
|	'transient'
|	'volatile'
;
```

### 12. `cu_BasicDeclaration` — O

[`cu_files.ye`, line 91](../Proposals/cu_files.ye#L91)

**Disposition:** The import, field/constant, and type alternatives are proposed declaration categories, not an exhaustive selected grammar.

```text
cu_BasicDeclaration
:	cu_ImportDeclaration
|	cu_FieldOrConstantDeclaration
|	cu_TypeDeclaration
;
```

### 13. `cu_ImportDeclaration` — O

[`cu_files.ye`, line 99](../Proposals/cu_files.ye#L99)

**Disposition:** The `import` plus `cu_Name` source form is proposed; imports and their manifest-based resolution require reconciliation with DEC-094.

```text
cu_ImportDeclaration
:	'import' cu_Name ';'
;
```

### 14. `cu_Name` — O

[`cu_files.ye`, line 105](../Proposals/cu_files.ye#L105)

**Disposition:** The RHS starts with `cu_PackageName` and permits dotted identifiers; that particular qualification constraint is not selected.

```text
cu_Name
:	cu_PackageName { '.' Identifier }
;
```

### 15. `cu_FieldOrConstantDeclaration` — O

[`cu_files.ye`, line 111](../Proposals/cu_files.ye#L111)

**Disposition:** The RHS puts optional `TypeParameters` before a type and declarator list, unlike DEC-011/052's name-first bindings; the source form is not selected.

```text
cu_FieldOrConstantDeclaration
:	[ TypeParameters ] cu_Type cu_VariableDeclaratorList ';'
;
```

### 16. `cu_VariableDeclaratorList` — O

[`cu_files.ye`, line 117](../Proposals/cu_files.ye#L117)

**Disposition:** The comma-separated list uses `cu_VariableDeclarator`; this declaration syntax is not selected by the source replacement.

```text
cu_VariableDeclaratorList
:	cu_VariableDeclarator { ',' cu_VariableDeclarator }
;
```

### 17. `cu_VariableDeclarator` — O

[`cu_files.ye`, line 123](../Proposals/cu_files.ye#L123)

**Disposition:** The `Identifier` with optional initializer uses a declarator form rather than DEC-011/052's name-first binding; `Expression` is defined in the other source.

```text
cu_VariableDeclarator
:	Identifier [ '=' Expression ]
;
```

### 18. `cu_TypeDeclaration` — O

[`cu_files.ye`, line 130](../Proposals/cu_files.ye#L130)

**Disposition:** The `typedef` form places the type before its name and uses Java-style `TypeParameters`; DEC-011/052 select name-first bindings and square-bracket templates instead.

```text
cu_TypeDeclaration
:	'typedef' [ TypeParameters ] cu_Type Identifier ';'
;
```

### 19. `cu_Type` — O

[`cu_files.ye`, line 137](../Proposals/cu_files.ye#L137)

**Disposition:** The optional `TypeArguments` reference crosses to the angle-bracket Java-type rule; DEC-011 selects square brackets for template arguments.

```text
cu_Type
:	cu_BasicType [ TypeArguments ]
;
```

### 20. `cu_BasicType` — O

[`cu_files.ye`, line 143](../Proposals/cu_files.ye#L143)

**Disposition:** The alternatives combine a name with value- and reference-type declarations; this classification and exact source shape remain open.

```text
cu_BasicType
:	cu_Name
|	cu_ValueTypeDeclaration
|	cu_ReferenceTypeDeclaration
;
```

### 21. `cu_ValueTypeDeclaration` — O

[`cu_files.ye`, line 150](../Proposals/cu_files.ye#L150)

**Disposition:** The split into ordinal and composed declarations is a proposed type classification, not an adopted rule.

```text
cu_ValueTypeDeclaration
:	cu_OrdinalTypeDeclaration
|	cu_ComposedTypeDeclaration
;
```

### 22. `cu_OrdinalTypeDeclaration` — O

[`cu_files.ye`, line 158](../Proposals/cu_files.ye#L158)

**Disposition:** The enum/subrange alternatives are proposed categories; their detailed syntax and semantic restrictions remain open.

```text
cu_OrdinalTypeDeclaration
:	cu_EnumDeclaration
|	cu_SubrangeDeclaration
;
```

### 23. `cu_ComposedTypeDeclaration` — O

[`cu_files.ye`, line 166](../Proposals/cu_files.ye#L166)

**Disposition:** The set, array, and struct alternatives are proposed categories; the alternatives do not establish an approved type grammar.

```text
cu_ComposedTypeDeclaration
:	cu_SetDeclaration
|	cu_ArrayDeclaration
|	cu_StructDeclaration
;
```

### 24. `cu_ReferenceTypeDeclaration` — O

[`cu_files.ye`, line 175](../Proposals/cu_files.ye#L175)

**Disposition:** The `ClassDeclaration` reference crosses into the Java-type source, while `cu_MixInDeclaration` is undefined; the alternatives are not adopted verbatim.

```text
cu_ReferenceTypeDeclaration
:	ClassDeclaration
|	cu_MixInDeclaration
;
```

### 25. `cu_EnumDeclaration` — O

[`cu_files.ye`, line 186](../Proposals/cu_files.ye#L186)

**Disposition:** The `enum` body and optional derivation are proposed syntax; `cu_Derivation` is undefined in the source pair.

```text
cu_EnumDeclaration
:	'enum' [ cu_Derivation ] '{' [ cu_EnumDeclaratorList [ ';' [ cu_DeclarationList ] ] ] '}'
;
```

### 26. `cu_EnumDeclaratorList` — O

[`cu_files.ye`, line 192](../Proposals/cu_files.ye#L192)

**Disposition:** The comma-separated `cu_EnumDeclarator` list is a proposed source rule; enumerator syntax and value rules remain open.

```text
cu_EnumDeclaratorList
:	cu_EnumDeclarator { ',' cu_EnumDeclarator }
;
```

### 27. `cu_EnumDeclarator` — O

[`cu_files.ye`, line 199](../Proposals/cu_files.ye#L199)

**Disposition:** The identifier with optional `= Expression` uses the other source's `Expression`; its exact enum syntax and value semantics are not selected.

```text
cu_EnumDeclarator
:	Identifier [ '=' Expression ]
;
```

### 28. `cu_SubrangeDeclaration` — O

[`cu_files.ye`, line 206](../Proposals/cu_files.ye#L206)

**Disposition:** The `range` body uses `Expression` from the other source and undefined `cu_Derivation`; its source syntax and bounds remain open.

```text
cu_SubrangeDeclaration
:	'range' [ cu_Derivation ] '{' Expression '...' Expression [ ';' [ cu_DeclarationList ] ] '}'
;
```

### 29. `cu_SetDeclaration` — O

[`cu_files.ye`, line 213](../Proposals/cu_files.ye#L213)

**Disposition:** The `set` body uses `cu_Type` and undefined `cu_Derivation`; the syntax and element restrictions are not selected.

```text
cu_SetDeclaration
:	'set' [ cu_Derivation ] '{' cu_Type [ ';' [ cu_DeclarationList ] ] '}'
;
```

### 30. `cu_ArrayDeclaration` — O

[`cu_files.ye`, line 221](../Proposals/cu_files.ye#L221)

**Disposition:** The `array` body references undefined `cu_Lambda` and `cu_Derivation`; it does not establish a selected array syntax.

```text
cu_ArrayDeclaration
:	'array' [ cu_Derivation ] '{' cu_Lambda [ ';' [ cu_DeclarationList ] ] '}'
;
```

### 31. `cu_StructDeclaration` — O

[`cu_files.ye`, line 229](../Proposals/cu_files.ye#L229)

**Disposition:** The `struct` body and declaration list are proposed; `cu_Derivation` is undefined and this RHS is not an adopted struct form.

```text
cu_StructDeclaration
:	'struct' [ cu_Derivation ] '{' [ cu_DeclarationList ] '}'
;
```

### 32. `cu_DeclarationList` — O

[`cu_files.ye`, line 235](../Proposals/cu_files.ye#L235)

**Disposition:** The RHS permits adjacent declarations without a separator; DEC-076's operator/operand model does not adopt this sequence as a parser rule.

```text
cu_DeclarationList
:	cu_Declaration { cu_Declaration }
;
```

### 33. `ClassDeclaration` — M

[`javatypes.ye`, line 1](../Proposals/javatypes.ye#L1)

**Disposition:** [Model-level only](#purpose-and-status): Its `NormalClassDeclaration` and `EnumDeclaration` alternatives are not themselves the approved class grammar.

```text
ClassDeclaration
:	NormalClassDeclaration
|	EnumDeclaration
;
```

### 34. `NormalClassDeclaration` — M

[`javatypes.ye`, line 6](../Proposals/javatypes.ye#L6)

**Disposition:** [Model-level only](#purpose-and-status): Its modifier, superclass, interface and body sequence is an outline-related concept, not an adopted Java-style declaration RHS.

```text
NormalClassDeclaration
:	{ ClassModifier } 'class' Identifier [ TypeParameters ] [ Superclass ] [ Superinterfaces ] ClassBody
;
```

### 35. `ClassModifier` — O

[`javatypes.ye`, line 10](../Proposals/javatypes.ye#L10)

**Disposition:** Its RHS references `Annotation` and uses `'public'`, `'protected'`, `'private'`, `'abstract'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
ClassModifier
:	Annotation
|	'public'
|	'protected'
|	'private'
|	'abstract'
|	'static'
|	'final'
|	'strictfp'
;
```

### 36. `TypeParameters` — O

[`javatypes.ye`, line 21](../Proposals/javatypes.ye#L21)

**Disposition:** Its RHS references `TypeParameterList` and uses `'<'`, `'>'`. The angle-bracket form conflicts with DEC-011's square-bracket templates.

```text
TypeParameters
:	'<' TypeParameterList '>'
;
```

### 37. `TypeParameterList` — O

[`javatypes.ye`, line 25](../Proposals/javatypes.ye#L25)

**Disposition:** Its RHS references `TypeParameter` and uses `','`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
TypeParameterList
:	TypeParameter { ',' TypeParameter }
;
```

### 38. `Superclass` — M

[`javatypes.ye`, line 29](../Proposals/javatypes.ye#L29)

**Disposition:** [Model-level only](#purpose-and-status): The `extends ClassType` source form and class-type details are not selected by accepting the superclass concept.

```text
Superclass
:	'extends' ClassType
;
```

### 39. `Superinterfaces` — M

[`javatypes.ye`, line 33](../Proposals/javatypes.ye#L33)

**Disposition:** [Model-level only](#purpose-and-status): The `implements InterfaceTypeList` source form and list details are not selected by accepting implemented interfaces.

```text
Superinterfaces
:	'implements' InterfaceTypeList
;
```

### 40. `InterfaceTypeList` — O

[`javatypes.ye`, line 37](../Proposals/javatypes.ye#L37)

**Disposition:** Its RHS references `InterfaceType` and uses `','`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
InterfaceTypeList
:	InterfaceType { ',' InterfaceType }
;
```

### 41. `ClassBody` — M

[`javatypes.ye`, line 41](../Proposals/javatypes.ye#L41)

**Disposition:** [Model-level only](#purpose-and-status): Its repeated `ClassBodyDeclaration` form is not an approved exhaustive body grammar.

```text
ClassBody
:	'{' { ClassBodyDeclaration } '}'
;
```

### 42. `ClassBodyDeclaration` — M

[`javatypes.ye`, line 45](../Proposals/javatypes.ye#L45)

**Disposition:** [Model-level only](#purpose-and-status): Its initializer and `ImportDeclaration` alternatives go beyond the outline; the latter is undefined in this source pair.

```text
ClassBodyDeclaration
:	ClassMemberDeclaration
|	InstanceInitializer
|	StaticInitializer
|	ConstructorDeclaration
|	ImportDeclaration
;
```

### 43. `ClassMemberDeclaration` — M

[`javatypes.ye`, line 53](../Proposals/javatypes.ye#L53)

**Disposition:** [Model-level only](#purpose-and-status): Its field, method, nested-type and empty-member alternatives are not adopted as an exhaustive member grammar.

```text
ClassMemberDeclaration
:	FieldDeclaration
|	MethodDeclaration
|	ClassDeclaration
|	InterfaceDeclaration
|	';'
;
```

### 44. `FieldDeclaration` — M

[`javatypes.ye`, line 61](../Proposals/javatypes.ye#L61)

**Disposition:** [Model-level only](#purpose-and-status): The Java-style modifier/type/declarator ordering is not approved by accepting fields; DEC-011/052 select name-first bindings.

```text
FieldDeclaration
:	{ FieldModifier } UnannType VariableDeclaratorList ';'
;
```

### 45. `FieldModifier` — O

[`javatypes.ye`, line 65](../Proposals/javatypes.ye#L65)

**Disposition:** Its RHS references `Annotation` and uses `'public'`, `'protected'`, `'private'`, `'static'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
FieldModifier
:	Annotation
|	'public'
|	'protected'
|	'private'
|	'static'
|	'final'
|	'transient'
|	'volatile'
;
```

### 46. `VariableDeclaratorList` — O

[`javatypes.ye`, line 76](../Proposals/javatypes.ye#L76)

**Disposition:** Its RHS references `VariableDeclarator` and uses `','`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
VariableDeclaratorList
:	VariableDeclarator { ',' VariableDeclarator }
;
```

### 47. `VariableDeclarator` — O

[`javatypes.ye`, line 80](../Proposals/javatypes.ye#L80)

**Disposition:** Its RHS references `VariableDeclaratorId`, `VariableInitializer` and uses `'='`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
VariableDeclarator
:	VariableDeclaratorId [ '=' VariableInitializer ]
;
```

### 48. `VariableDeclaratorId` — O

[`javatypes.ye`, line 84](../Proposals/javatypes.ye#L84)

**Disposition:** Its RHS references `Identifier`, `Dims`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
VariableDeclaratorId
:	Identifier [ Dims ]
;
```

### 49. `VariableInitializer` — O

[`javatypes.ye`, line 88](../Proposals/javatypes.ye#L88)

**Disposition:** Its RHS references `Expression`, `ArrayInitializer`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
VariableInitializer
:	Expression
|	ArrayInitializer
;
```

### 50. `UnannType` — O

[`javatypes.ye`, line 93](../Proposals/javatypes.ye#L93)

**Disposition:** Its RHS references `UnannPrimitiveType`, `UnannReferenceType`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
UnannType
:	UnannPrimitiveType
|	UnannReferenceType
;
```

### 51. `UnannPrimitiveType` — O

[`javatypes.ye`, line 98](../Proposals/javatypes.ye#L98)

**Disposition:** Its RHS references `NumericType` and uses `'boolean'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
UnannPrimitiveType
:	NumericType
|	'boolean'
;
```

### 52. `UnannReferenceType` — O

[`javatypes.ye`, line 103](../Proposals/javatypes.ye#L103)

**Disposition:** Its RHS references `UnannClassOrInterfaceType`, `UnannTypeVariable`, `UnannArrayType`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
UnannReferenceType
:	UnannClassOrInterfaceType
|	UnannTypeVariable
|	UnannArrayType
;
```

### 53. `UnannClassOrInterfaceType` — O

[`javatypes.ye`, line 109](../Proposals/javatypes.ye#L109)

**Disposition:** Its RHS references `UnannClassType`, `UnannInterfaceType`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
UnannClassOrInterfaceType
:	UnannClassType
|	UnannInterfaceType
;
```

### 54. `UnannClassType` — O

[`javatypes.ye`, line 114](../Proposals/javatypes.ye#L114)

**Disposition:** Its RHS references `Identifier`, `TypeArguments`, `UnannClassOrInterfaceType`, `Annotation` and uses `'.'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
UnannClassType
:	Identifier [ TypeArguments ]
|	UnannClassOrInterfaceType '.' { Annotation } Identifier [ TypeArguments ]
;
```

### 55. `UnannInterfaceType` — O

[`javatypes.ye`, line 119](../Proposals/javatypes.ye#L119)

**Disposition:** Its RHS references `UnannClassType`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
UnannInterfaceType
:	UnannClassType
;
```

### 56. `UnannTypeVariable` — O

[`javatypes.ye`, line 123](../Proposals/javatypes.ye#L123)

**Disposition:** Its RHS references `Identifier`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
UnannTypeVariable
:	Identifier
;
```

### 57. `UnannArrayType` — O

[`javatypes.ye`, line 127](../Proposals/javatypes.ye#L127)

**Disposition:** Its RHS references `UnannPrimitiveType`, `Dims`, `UnannClassOrInterfaceType`, `UnannTypeVariable`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
UnannArrayType
:	UnannPrimitiveType Dims
|	UnannClassOrInterfaceType Dims
|	UnannTypeVariable Dims
;
```

### 58. `MethodDeclaration` — M

[`javatypes.ye`, line 133](../Proposals/javatypes.ye#L133)

**Disposition:** [Model-level only](#purpose-and-status): The Java-style modifier/header/body sequence is not approved by accepting method concepts.

```text
MethodDeclaration
:	{ MethodModifier } MethodHeader MethodBody
;
```

### 59. `MethodModifier` — O

[`javatypes.ye`, line 137](../Proposals/javatypes.ye#L137)

**Disposition:** Its RHS references `Annotation` and uses `'public'`, `'protected'`, `'private'`, `'abstract'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
MethodModifier
:	Annotation
|	'public'
|	'protected'
|	'private'
|	'abstract'
|	'static'
|	'final'
|	'synchronized'
|	'native'
|	'strictfp'
;
```

### 60. `MethodHeader` — O

[`javatypes.ye`, line 150](../Proposals/javatypes.ye#L150)

**Disposition:** Its RHS references `Result`, `MethodDeclarator`, `Throws`, `TypeParameters`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
MethodHeader
:	Result MethodDeclarator [ Throws ]
|	TypeParameters { Annotation } Result MethodDeclarator [ Throws ]
;
```

### 61. `Result` — O

[`javatypes.ye`, line 155](../Proposals/javatypes.ye#L155)

**Disposition:** Its RHS references `UnannType` and uses `'void'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
Result
:	UnannType
|	'void'
;
```

### 62. `MethodDeclarator` — O

[`javatypes.ye`, line 160](../Proposals/javatypes.ye#L160)

**Disposition:** Its RHS references `Identifier`, `FormalParameterList`, `Dims` and uses `'('`, `')'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
MethodDeclarator
:	Identifier '(' [ FormalParameterList ] ')' [ Dims ]
;
```

### 63. `FormalParameterList` — O

[`javatypes.ye`, line 164](../Proposals/javatypes.ye#L164)

**Disposition:** Its RHS references `FormalParameters`, `LastFormalParameter` and uses `','`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
FormalParameterList
:	FormalParameters ',' LastFormalParameter
|	LastFormalParameter
;
```

### 64. `FormalParameters` — O

[`javatypes.ye`, line 169](../Proposals/javatypes.ye#L169)

**Disposition:** Its RHS references `FormalParameter`, `ReceiverParameter` and uses `','`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
FormalParameters
:	FormalParameter { ',' FormalParameter }
|	ReceiverParameter { ',' FormalParameter }
;
```

### 65. `FormalParameter` — O

[`javatypes.ye`, line 174](../Proposals/javatypes.ye#L174)

**Disposition:** Its RHS references `VariableModifier`, `UnannType`, `VariableDeclaratorId`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
FormalParameter
:	{ VariableModifier } UnannType VariableDeclaratorId
;
```

### 66. `VariableModifier` — O

[`javatypes.ye`, line 178](../Proposals/javatypes.ye#L178)

**Disposition:** Its RHS references `Annotation` and uses `'final'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
VariableModifier
:	Annotation
|	'final'
;
```

### 67. `LastFormalParameter` — O

[`javatypes.ye`, line 183](../Proposals/javatypes.ye#L183)

**Disposition:** Its RHS references `VariableModifier`, `UnannType`, `Annotation`, `VariableDeclaratorId` and uses `'...'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
LastFormalParameter
:	{ VariableModifier } UnannType { Annotation } '...' VariableDeclaratorId
|	FormalParameter
;
```

### 68. `ReceiverParameter` — O

[`javatypes.ye`, line 188](../Proposals/javatypes.ye#L188)

**Disposition:** Its RHS references `Annotation`, `UnannType`, `Identifier` and uses `'.'`, `'this'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
ReceiverParameter
:	{ Annotation } UnannType [ Identifier '.' ] 'this'
;
```

### 69. `Throws` — O

[`javatypes.ye`, line 192](../Proposals/javatypes.ye#L192)

**Disposition:** Its RHS references `ExceptionTypeList` and uses `'throws'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
Throws
:	'throws' ExceptionTypeList
;
```

### 70. `ExceptionTypeList` — O

[`javatypes.ye`, line 196](../Proposals/javatypes.ye#L196)

**Disposition:** Its RHS references `ExceptionType` and uses `','`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
ExceptionTypeList
:	ExceptionType { ',' ExceptionType }
;
```

### 71. `ExceptionType` — O

[`javatypes.ye`, line 200](../Proposals/javatypes.ye#L200)

**Disposition:** Its RHS references `ClassType`, `TypeVariable`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
ExceptionType
:	ClassType
|	TypeVariable
;
```

### 72. `MethodBody` — O

[`javatypes.ye`, line 205](../Proposals/javatypes.ye#L205)

**Disposition:** Its RHS references `Block` and uses `';'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
MethodBody
:	Block
|	';'
;
```

### 73. `InstanceInitializer` — O

[`javatypes.ye`, line 210](../Proposals/javatypes.ye#L210)

**Disposition:** Its RHS references `Block`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
InstanceInitializer
:	Block
;
```

### 74. `StaticInitializer` — O

[`javatypes.ye`, line 214](../Proposals/javatypes.ye#L214)

**Disposition:** Its RHS references `Block` and uses `'static'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
StaticInitializer
:	'static' Block
;
```

### 75. `ConstructorDeclaration` — M

[`javatypes.ye`, line 218](../Proposals/javatypes.ye#L218)

**Disposition:** [Model-level only](#purpose-and-status): The modifier/declarator/throws/body sequence is not approved by accepting constructor concepts.

```text
ConstructorDeclaration
:	{ ConstructorModifier } ConstructorDeclarator [ Throws ] ConstructorBody
;
```

### 76. `ConstructorModifier` — O

[`javatypes.ye`, line 222](../Proposals/javatypes.ye#L222)

**Disposition:** Its RHS references `Annotation` and uses `'public'`, `'protected'`, `'private'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
ConstructorModifier
:	Annotation
|	'public'
|	'protected'
|	'private'
;
```

### 77. `ConstructorDeclarator` — O

[`javatypes.ye`, line 229](../Proposals/javatypes.ye#L229)

**Disposition:** Its RHS references `TypeParameters`, `SimpleTypeName`, `FormalParameterList` and uses `'('`, `')'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
ConstructorDeclarator
:	[ TypeParameters ] SimpleTypeName '(' [ FormalParameterList ] ')'
;
```

### 78. `ConstructorBody` — O

[`javatypes.ye`, line 233](../Proposals/javatypes.ye#L233)

**Disposition:** Its RHS references `ExplicitConstructorInvocation`, `BlockStatements` and uses `'{'`, `'}'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
ConstructorBody
:	'{' [ ExplicitConstructorInvocation ] [ BlockStatements ] '}'
;
```

### 79. `ExplicitConstructorInvocation` — O

[`javatypes.ye`, line 237](../Proposals/javatypes.ye#L237)

**Disposition:** Its RHS references `TypeArguments`, `ArgumentList`, `ExpressionName`, `Primary` and uses `'this'`, `'('`, `')'`, `';'`. The explicit Java constructor-invocation forms are not selected.

```text
ExplicitConstructorInvocation
:	[ TypeArguments ] 'this' '(' [ ArgumentList ] ')' ';'
|	[ TypeArguments ] 'super' '(' [ ArgumentList ] ')' ';'
|	ExpressionName '.' [ TypeArguments ] 'super' '(' [ ArgumentList ] ')' ';'
|	Primary '.' [ TypeArguments ] 'super' '(' [ ArgumentList ] ')' ';'
;
```

### 80. `EnumDeclaration` — J

[`javatypes.ye`, line 244](../Proposals/javatypes.ye#L244)

**Disposition:** Its RHS references `ClassModifier`, `Identifier`, `Superinterfaces`, `EnumBody` and uses `'enum'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EnumDeclaration
:	{ ClassModifier } 'enum' Identifier [ Superinterfaces ] EnumBody
;
```

### 81. `EnumBody` — J

[`javatypes.ye`, line 248](../Proposals/javatypes.ye#L248)

**Disposition:** Its RHS references `EnumConstantList`, `EnumBodyDeclarations` and uses `'{'`, `','`, `'}'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EnumBody
:	'{' [ EnumConstantList ] [ ',' ] [ EnumBodyDeclarations ] '}'
;
```

### 82. `EnumConstantList` — J

[`javatypes.ye`, line 252](../Proposals/javatypes.ye#L252)

**Disposition:** Its RHS references `EnumConstant` and uses `','`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EnumConstantList
:	EnumConstant { ',' EnumConstant }
;
```

### 83. `EnumConstant` — J

[`javatypes.ye`, line 256](../Proposals/javatypes.ye#L256)

**Disposition:** Its RHS references `EnumConstantModifier`, `Identifier`, `ArgumentList`, `ClassBody` and uses `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EnumConstant
:	{ EnumConstantModifier } Identifier [ '(' [ ArgumentList ] ')' ] [ ClassBody ]
;
```

### 84. `EnumConstantModifier` — J

[`javatypes.ye`, line 260](../Proposals/javatypes.ye#L260)

**Disposition:** Its RHS references `Annotation`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EnumConstantModifier
:	Annotation
;
```

### 85. `EnumBodyDeclarations` — J

[`javatypes.ye`, line 264](../Proposals/javatypes.ye#L264)

**Disposition:** Its RHS references `ClassBodyDeclaration` and uses `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EnumBodyDeclarations
:	';' { ClassBodyDeclaration }
;
```

### 86. `InterfaceDeclaration` — M

[`javatypes.ye`, line 270](../Proposals/javatypes.ye#L270)

**Disposition:** [Model-level only](#purpose-and-status): The normal-interface and annotation-type alternatives are not approved merely by accepting nested interfaces.

```text
InterfaceDeclaration
:	NormalInterfaceDeclaration
|	AnnotationTypeDeclaration
;
```

### 87. `NormalInterfaceDeclaration` — M

[`javatypes.ye`, line 275](../Proposals/javatypes.ye#L275)

**Disposition:** [Model-level only](#purpose-and-status): The Java-style modifier, type-parameter, extension and body syntax is not selected by the interface concept.

```text
NormalInterfaceDeclaration
:	{ InterfaceModifier } 'interface' Identifier [ TypeParameters ] [ ExtendsInterfaces ] InterfaceBody
;
```

### 88. `InterfaceModifier` — O

[`javatypes.ye`, line 279](../Proposals/javatypes.ye#L279)

**Disposition:** Its RHS references `Annotation` and uses `'public'`, `'protected'`, `'private'`, `'abstract'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
InterfaceModifier
:	Annotation
|	'public'
|	'protected'
|	'private'
|	'abstract'
|	'static'
|	'strictfp'
;
```

### 89. `ExtendsInterfaces` — O

[`javatypes.ye`, line 289](../Proposals/javatypes.ye#L289)

**Disposition:** Its RHS references `InterfaceTypeList` and uses `'extends'`. This exact source rule and its detailed restrictions remain open, not provisionally accepted.

```text
ExtendsInterfaces
:	'extends' InterfaceTypeList
;
```

### 90. `InterfaceBody` — M

[`javatypes.ye`, line 293](../Proposals/javatypes.ye#L293)

**Disposition:** [Model-level only](#purpose-and-status): Its repeated `InterfaceMemberDeclaration` form is not an approved exhaustive interface-body grammar.

```text
InterfaceBody
:	'{' { InterfaceMemberDeclaration } '}'
;
```

### 91. `InterfaceMemberDeclaration` — M

[`javatypes.ye`, line 297](../Proposals/javatypes.ye#L297)

**Disposition:** [Model-level only](#purpose-and-status): Its constant, method, nested-type and empty-member alternatives are not adopted as an exhaustive interface grammar.

```text
InterfaceMemberDeclaration
:	ConstantDeclaration
|	InterfaceMethodDeclaration
|	ClassDeclaration
|	InterfaceDeclaration
|	';'
;
```

### 92. `ConstantDeclaration` — J

[`javatypes.ye`, line 305](../Proposals/javatypes.ye#L305)

**Disposition:** Its RHS references `ConstantModifier`, `UnannType`, `VariableDeclaratorList` and uses `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ConstantDeclaration
:	{ ConstantModifier } UnannType VariableDeclaratorList ';'
;
```

### 93. `ConstantModifier` — J

[`javatypes.ye`, line 309](../Proposals/javatypes.ye#L309)

**Disposition:** Its RHS references `Annotation` and uses `'public'`, `'static'`, `'final'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ConstantModifier
:	Annotation
|	'public'
|	'static'
|	'final'
;
```

### 94. `InterfaceMethodDeclaration` — J

[`javatypes.ye`, line 316](../Proposals/javatypes.ye#L316)

**Disposition:** Its RHS references `InterfaceMethodModifier`, `MethodHeader`, `MethodBody`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
InterfaceMethodDeclaration
:	{ InterfaceMethodModifier } MethodHeader MethodBody
;
```

### 95. `InterfaceMethodModifier` — J

[`javatypes.ye`, line 320](../Proposals/javatypes.ye#L320)

**Disposition:** Its RHS references `Annotation` and uses `'public'`, `'abstract'`, `'default'`, `'static'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
InterfaceMethodModifier
:	Annotation
|	'public'
|	'abstract'
|	'default'
|	'static'
|	'strictfp'
;
```

### 96. `AnnotationTypeDeclaration` — J

[`javatypes.ye`, line 329](../Proposals/javatypes.ye#L329)

**Disposition:** Its RHS references `InterfaceModifier`, `Identifier`, `AnnotationTypeBody` and uses `'@'`, `'interface'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AnnotationTypeDeclaration
:	{ InterfaceModifier } '@' 'interface' Identifier AnnotationTypeBody
;
```

### 97. `AnnotationTypeBody` — J

[`javatypes.ye`, line 333](../Proposals/javatypes.ye#L333)

**Disposition:** Its RHS references `AnnotationTypeMemberDeclaration` and uses `'{'`, `'}'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AnnotationTypeBody
:	'{' { AnnotationTypeMemberDeclaration } '}'
;
```

### 98. `AnnotationTypeMemberDeclaration` — J

[`javatypes.ye`, line 337](../Proposals/javatypes.ye#L337)

**Disposition:** Its RHS references `AnnotationTypeElementDeclaration`, `ConstantDeclaration`, `ClassDeclaration`, `InterfaceDeclaration` and uses `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AnnotationTypeMemberDeclaration
:	AnnotationTypeElementDeclaration
|	ConstantDeclaration
|	ClassDeclaration
|	InterfaceDeclaration
|	';'
;
```

### 99. `AnnotationTypeElementDeclaration` — J

[`javatypes.ye`, line 345](../Proposals/javatypes.ye#L345)

**Disposition:** Its RHS references `AnnotationTypeElementModifier`, `UnannType`, `Identifier`, `Dims` and uses `'('`, `')'`, `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AnnotationTypeElementDeclaration
:	{ AnnotationTypeElementModifier } UnannType Identifier '(' ')' [ Dims ] [ DefaultValue ] ';'
;
```

### 100. `AnnotationTypeElementModifier` — J

[`javatypes.ye`, line 349](../Proposals/javatypes.ye#L349)

**Disposition:** Its RHS references `Annotation` and uses `'public'`, `'abstract'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AnnotationTypeElementModifier
:	Annotation
|	'public'
|	'abstract'
;
```

### 101. `DefaultValue` — J

[`javatypes.ye`, line 355](../Proposals/javatypes.ye#L355)

**Disposition:** Its RHS references `ElementValue` and uses `'default'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
DefaultValue
:	'default' ElementValue
;
```

### 102. `Annotation` — J

[`javatypes.ye`, line 359](../Proposals/javatypes.ye#L359)

**Disposition:** Its RHS references `NormalAnnotation`, `MarkerAnnotation`, `SingleElementAnnotation`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Annotation
:	NormalAnnotation
|	MarkerAnnotation
|	SingleElementAnnotation
;
```

### 103. `NormalAnnotation` — J

[`javatypes.ye`, line 365](../Proposals/javatypes.ye#L365)

**Disposition:** Its RHS references `TypeName`, `ElementValuePairList` and uses `'@'`, `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
NormalAnnotation
:	'@' TypeName '(' [ ElementValuePairList ] ')'
;
```

### 104. `ElementValuePairList` — J

[`javatypes.ye`, line 369](../Proposals/javatypes.ye#L369)

**Disposition:** Its RHS references `ElementValuePair` and uses `','`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ElementValuePairList
:	ElementValuePair { ',' ElementValuePair }
;
```

### 105. `ElementValuePair` — J

[`javatypes.ye`, line 373](../Proposals/javatypes.ye#L373)

**Disposition:** Its RHS references `Identifier`, `ElementValue` and uses `'='`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ElementValuePair
:	Identifier '=' ElementValue
;
```

### 106. `ElementValue` — J

[`javatypes.ye`, line 377](../Proposals/javatypes.ye#L377)

**Disposition:** Its RHS references `ConditionalExpression`, `ElementValueArrayInitializer`, `Annotation`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ElementValue
:	ConditionalExpression
|	ElementValueArrayInitializer
|	Annotation
;
```

### 107. `ElementValueArrayInitializer` — J

[`javatypes.ye`, line 383](../Proposals/javatypes.ye#L383)

**Disposition:** Its RHS references `ElementValueList` and uses `'{'`, `','`, `'}'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ElementValueArrayInitializer
:	'{' [ ElementValueList ] [ ',' ] '}'
;
```

### 108. `ElementValueList` — J

[`javatypes.ye`, line 387](../Proposals/javatypes.ye#L387)

**Disposition:** Its RHS references `ElementValue` and uses `','`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ElementValueList
:	ElementValue { ',' ElementValue }
;
```

### 109. `MarkerAnnotation` — J

[`javatypes.ye`, line 391](../Proposals/javatypes.ye#L391)

**Disposition:** Its RHS references `TypeName` and uses `'@'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
MarkerAnnotation
:	'@' TypeName
;
```

### 110. `SingleElementAnnotation` — J

[`javatypes.ye`, line 395](../Proposals/javatypes.ye#L395)

**Disposition:** Its RHS references `TypeName`, `ElementValue` and uses `'@'`, `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
SingleElementAnnotation
:	'@' TypeName '(' ElementValue ')'
;
```

### 111. `ArrayInitializer` — J

[`javatypes.ye`, line 401](../Proposals/javatypes.ye#L401)

**Disposition:** Its RHS references `VariableInitializerList` and uses `','`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ArrayInitializer
:	{ [ VariableInitializerList ] [ ',' ] }
;
```

### 112. `VariableInitializerList` — J

[`javatypes.ye`, line 405](../Proposals/javatypes.ye#L405)

**Disposition:** Its RHS references `VariableInitializer` and uses `','`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
VariableInitializerList
:	VariableInitializer { ',' VariableInitializer }
;
```

### 113. `Block` — J

[`javatypes.ye`, line 411](../Proposals/javatypes.ye#L411)

**Disposition:** Its RHS references `BlockStatements` and uses `'{'`, `'}'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Block
:	'{' [ BlockStatements ] '}'
;
```

### 114. `BlockStatements` — J

[`javatypes.ye`, line 415](../Proposals/javatypes.ye#L415)

**Disposition:** Its RHS references `BlockStatement`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
BlockStatements
:	BlockStatement { BlockStatement }
;
```

### 115. `BlockStatement` — J

[`javatypes.ye`, line 419](../Proposals/javatypes.ye#L419)

**Disposition:** Its RHS references `LocalVariableDeclarationStatement`, `ClassDeclaration`, `Statement`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
BlockStatement
:	LocalVariableDeclarationStatement
|	ClassDeclaration
|	Statement
;
```

### 116. `LocalVariableDeclarationStatement` — J

[`javatypes.ye`, line 425](../Proposals/javatypes.ye#L425)

**Disposition:** Its RHS references `LocalVariableDeclaration` and uses `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
LocalVariableDeclarationStatement
:	LocalVariableDeclaration ';'
;
```

### 117. `LocalVariableDeclaration` — J

[`javatypes.ye`, line 429](../Proposals/javatypes.ye#L429)

**Disposition:** Its RHS references `VariableModifier`, `UnannType`, `VariableDeclaratorList`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
LocalVariableDeclaration
:	{ VariableModifier } UnannType VariableDeclaratorList
;
```

### 118. `Statement` — J

[`javatypes.ye`, line 433](../Proposals/javatypes.ye#L433)

**Disposition:** Its RHS references `StatementWithoutTrailingSubstatement`, `LabeledStatement`, `IfThenStatement`, `IfThenElseStatement`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Statement
:	StatementWithoutTrailingSubstatement
|	LabeledStatement
|	IfThenStatement
|	IfThenElseStatement
|	WhileStatement
|	ForStatement
;
```

### 119. `StatementNoShortIf` — J

[`javatypes.ye`, line 442](../Proposals/javatypes.ye#L442)

**Disposition:** Its RHS references `StatementWithoutTrailingSubstatement`, `LabeledStatementNoShortIf`, `IfThenElseStatementNoShortIf`, `WhileStatementNoShortIf`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
StatementNoShortIf
:	StatementWithoutTrailingSubstatement
|	LabeledStatementNoShortIf
|	IfThenElseStatementNoShortIf
|	WhileStatementNoShortIf
|	ForStatementNoShortIf
;
```

### 120. `StatementWithoutTrailingSubstatement` — J

[`javatypes.ye`, line 450](../Proposals/javatypes.ye#L450)

**Disposition:** Its RHS references `Block`, `EmptyStatement`, `ExpressionStatement`, `AssertStatement`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
StatementWithoutTrailingSubstatement
:	Block
|	EmptyStatement
|	ExpressionStatement
|	AssertStatement
|	SwitchStatement
|	DoStatement
|	BreakStatement
|	ContinueStatement
|	ReturnStatement
|	SynchronizedStatement
|	ThrowStatement
|	TryStatement
;
```

### 121. `EmptyStatement` — J

[`javatypes.ye`, line 465](../Proposals/javatypes.ye#L465)

**Disposition:** Its RHS uses `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EmptyStatement
:	';'
;
```

### 122. `LabeledStatement` — J

[`javatypes.ye`, line 469](../Proposals/javatypes.ye#L469)

**Disposition:** Its RHS references `Identifier`, `Statement` and uses `':'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
LabeledStatement
:	Identifier ':' Statement
;
```

### 123. `LabeledStatementNoShortIf` — J

[`javatypes.ye`, line 473](../Proposals/javatypes.ye#L473)

**Disposition:** Its RHS references `Identifier`, `StatementNoShortIf` and uses `':'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
LabeledStatementNoShortIf
:	Identifier ':' StatementNoShortIf
;
```

### 124. `ExpressionStatement` — J

[`javatypes.ye`, line 477](../Proposals/javatypes.ye#L477)

**Disposition:** Its RHS references `StatementExpression` and uses `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ExpressionStatement
:	StatementExpression ';'
;
```

### 125. `StatementExpression` — J

[`javatypes.ye`, line 481](../Proposals/javatypes.ye#L481)

**Disposition:** Its RHS references `Assignment`, `PreIncrementExpression`, `PreDecrementExpression`, `PostIncrementExpression`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
StatementExpression
:	Assignment
|	PreIncrementExpression
|	PreDecrementExpression
|	PostIncrementExpression
|	PostDecrementExpression
|	MethodInvocation
|	ClassInstanceCreationExpression
;
```

### 126. `IfThenStatement` — J

[`javatypes.ye`, line 491](../Proposals/javatypes.ye#L491)

**Disposition:** Its RHS references `Expression`, `Statement` and uses `'if'`, `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
IfThenStatement
:	'if' '(' Expression ')' Statement
;
```

### 127. `IfThenElseStatement` — J

[`javatypes.ye`, line 495](../Proposals/javatypes.ye#L495)

**Disposition:** Its RHS references `Expression`, `StatementNoShortIf`, `Statement` and uses `'if'`, `'('`, `')'`, `'else'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
IfThenElseStatement
:	'if' '(' Expression ')' StatementNoShortIf 'else' Statement
;
```

### 128. `IfThenElseStatementNoShortIf` — J

[`javatypes.ye`, line 499](../Proposals/javatypes.ye#L499)

**Disposition:** Its RHS references `Expression`, `StatementNoShortIf` and uses `'if'`, `'('`, `')'`, `'else'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
IfThenElseStatementNoShortIf
:	'if' '(' Expression ')' StatementNoShortIf 'else' StatementNoShortIf
;
```

### 129. `AssertStatement` — J

[`javatypes.ye`, line 503](../Proposals/javatypes.ye#L503)

**Disposition:** Its RHS references `Expression` and uses `'assert'`, `';'`, `':'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AssertStatement
:	'assert' Expression ';'
|	'assert' Expression ':' Expression ';'
;
```

### 130. `SwitchStatement` — J

[`javatypes.ye`, line 508](../Proposals/javatypes.ye#L508)

**Disposition:** Its RHS references `Expression`, `SwitchBlock` and uses `'switch'`, `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
SwitchStatement
:	'switch' '(' Expression ')' SwitchBlock
;
```

### 131. `SwitchBlock` — J

[`javatypes.ye`, line 512](../Proposals/javatypes.ye#L512)

**Disposition:** Its RHS references `SwitchBlockStatementGroup`, `SwitchLabel` and uses `'{'`, `'}'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
SwitchBlock
:	'{' { SwitchBlockStatementGroup } { SwitchLabel } '}'
;
```

### 132. `SwitchBlockStatementGroup` — J

[`javatypes.ye`, line 516](../Proposals/javatypes.ye#L516)

**Disposition:** Its RHS references `SwitchLabels`, `BlockStatements`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
SwitchBlockStatementGroup
:	SwitchLabels BlockStatements
;
```

### 133. `SwitchLabels` — J

[`javatypes.ye`, line 520](../Proposals/javatypes.ye#L520)

**Disposition:** Its RHS references `SwitchLabel`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
SwitchLabels
:	SwitchLabel { SwitchLabel }
;
```

### 134. `SwitchLabel` — J

[`javatypes.ye`, line 524](../Proposals/javatypes.ye#L524)

**Disposition:** Its RHS references `ConstantExpression`, `EnumConstantName` and uses `'case'`, `':'`, `'default'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
SwitchLabel
:	'case' ConstantExpression ':'
|	'case' EnumConstantName ':'
|	'default' ':'
;
```

### 135. `EnumConstantName` — J

[`javatypes.ye`, line 530](../Proposals/javatypes.ye#L530)

**Disposition:** Its RHS references `Identifier`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EnumConstantName
:	Identifier
;
```

### 136. `WhileStatement` — J

[`javatypes.ye`, line 534](../Proposals/javatypes.ye#L534)

**Disposition:** Its RHS references `Expression`, `Statement` and uses `'while'`, `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
WhileStatement
:	'while' '(' Expression ')' Statement
;
```

### 137. `WhileStatementNoShortIf` — J

[`javatypes.ye`, line 538](../Proposals/javatypes.ye#L538)

**Disposition:** Its RHS references `Expression`, `StatementNoShortIf` and uses `'while'`, `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
WhileStatementNoShortIf
:	'while' '(' Expression ')' StatementNoShortIf
;
```

### 138. `DoStatement` — J

[`javatypes.ye`, line 542](../Proposals/javatypes.ye#L542)

**Disposition:** Its RHS references `Statement`, `Expression` and uses `'do'`, `'while'`, `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
DoStatement
:	'do' Statement 'while' '(' Expression ')' ';'
;
```

### 139. `ForStatement` — J

[`javatypes.ye`, line 546](../Proposals/javatypes.ye#L546)

**Disposition:** Its RHS references `BasicForStatement`, `EnhancedForStatement`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ForStatement
:	BasicForStatement
|	EnhancedForStatement
;
```

### 140. `ForStatementNoShortIf` — J

[`javatypes.ye`, line 551](../Proposals/javatypes.ye#L551)

**Disposition:** Its RHS references `BasicForStatementNoShortIf`, `EnhancedForStatementNoShortIf`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ForStatementNoShortIf
:	BasicForStatementNoShortIf
|	EnhancedForStatementNoShortIf
;
```

### 141. `BasicForStatement` — J

[`javatypes.ye`, line 556](../Proposals/javatypes.ye#L556)

**Disposition:** Its RHS references `ForInit`, `Expression`, `ForUpdate`, `Statement` and uses `'for'`, `'('`, `';'`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
BasicForStatement
:	'for' '(' [ ForInit ] ';' [ Expression ] ';' [ ForUpdate ] ')' Statement
;
```

### 142. `BasicForStatementNoShortIf` — J

[`javatypes.ye`, line 560](../Proposals/javatypes.ye#L560)

**Disposition:** Its RHS references `ForInit`, `Expression`, `ForUpdate`, `StatementNoShortIf` and uses `'for'`, `'('`, `';'`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
BasicForStatementNoShortIf
:	'for' '(' [ ForInit ] ';' [ Expression ] ';' [ ForUpdate ] ')' StatementNoShortIf
;
```

### 143. `ForInit` — J

[`javatypes.ye`, line 564](../Proposals/javatypes.ye#L564)

**Disposition:** Its RHS references `StatementExpressionList`, `LocalVariableDeclaration`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ForInit
:	StatementExpressionList
|	LocalVariableDeclaration
;
```

### 144. `ForUpdate` — J

[`javatypes.ye`, line 569](../Proposals/javatypes.ye#L569)

**Disposition:** Its RHS references `StatementExpressionList`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ForUpdate
:	StatementExpressionList
;
```

### 145. `StatementExpressionList` — J

[`javatypes.ye`, line 573](../Proposals/javatypes.ye#L573)

**Disposition:** Its RHS references `StatementExpression` and uses `','`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
StatementExpressionList
:	StatementExpression { ',' StatementExpression }
;
```

### 146. `EnhancedForStatement` — J

[`javatypes.ye`, line 577](../Proposals/javatypes.ye#L577)

**Disposition:** Its RHS references `VariableModifier`, `UnannType`, `VariableDeclaratorId`, `Expression` and uses `'for'`, `'('`, `':'`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EnhancedForStatement
:	'for' '(' { VariableModifier } UnannType VariableDeclaratorId ':' Expression ')' Statement
;
```

### 147. `EnhancedForStatementNoShortIf` — J

[`javatypes.ye`, line 581](../Proposals/javatypes.ye#L581)

**Disposition:** Its RHS references `VariableModifier`, `UnannType`, `VariableDeclaratorId`, `Expression` and uses `'for'`, `'('`, `':'`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EnhancedForStatementNoShortIf
:	'for' '(' { VariableModifier } UnannType VariableDeclaratorId ':' Expression ')' StatementNoShortIf
;
```

### 148. `BreakStatement` — J

[`javatypes.ye`, line 585](../Proposals/javatypes.ye#L585)

**Disposition:** Its RHS references `Identifier` and uses `'break'`, `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
BreakStatement
:	'break' [ Identifier ] ';'
;
```

### 149. `ContinueStatement` — J

[`javatypes.ye`, line 589](../Proposals/javatypes.ye#L589)

**Disposition:** Its RHS references `Identifier` and uses `'continue'`, `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ContinueStatement
:	'continue' [ Identifier ] ';'
;
```

### 150. `ReturnStatement` — J

[`javatypes.ye`, line 593](../Proposals/javatypes.ye#L593)

**Disposition:** Its RHS references `Expression` and uses `'return'`, `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ReturnStatement
:	'return' [ Expression ] ';'
;
```

### 151. `ThrowStatement` — J

[`javatypes.ye`, line 597](../Proposals/javatypes.ye#L597)

**Disposition:** Its RHS references `Expression` and uses `'throw'`, `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ThrowStatement
:	'throw' Expression ';'
;
```

### 152. `SynchronizedStatement` — J

[`javatypes.ye`, line 601](../Proposals/javatypes.ye#L601)

**Disposition:** Its RHS references `Expression`, `Block` and uses `'synchronized'`, `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
SynchronizedStatement
:	'synchronized' '(' Expression ')' Block
;
```

### 153. `TryStatement` — J

[`javatypes.ye`, line 605](../Proposals/javatypes.ye#L605)

**Disposition:** Its RHS references `Block`, `Catches`, `Finally`, `TryWithResourcesStatement` and uses `'try'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
TryStatement
:	'try' Block Catches
|	'try' Block [ Catches ] Finally
|	TryWithResourcesStatement
;
```

### 154. `Catches` — J

[`javatypes.ye`, line 611](../Proposals/javatypes.ye#L611)

**Disposition:** Its RHS references `CatchClause`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Catches
:	CatchClause { CatchClause }
;
```

### 155. `CatchClause` — J

[`javatypes.ye`, line 615](../Proposals/javatypes.ye#L615)

**Disposition:** Its RHS references `CatchFormalParameter`, `Block` and uses `'catch'`, `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
CatchClause
:	'catch' '(' CatchFormalParameter ')' Block
;
```

### 156. `CatchFormalParameter` — J

[`javatypes.ye`, line 619](../Proposals/javatypes.ye#L619)

**Disposition:** Its RHS references `VariableModifier`, `CatchType`, `VariableDeclaratorId`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
CatchFormalParameter
:	{ VariableModifier } CatchType VariableDeclaratorId
;
```

### 157. `CatchType` — J

[`javatypes.ye`, line 623](../Proposals/javatypes.ye#L623)

**Disposition:** Its RHS references `UnannClassType`, `ClassType` and uses `'|'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
CatchType
:	UnannClassType { '|' ClassType }
;
```

### 158. `Finally` — J

[`javatypes.ye`, line 627](../Proposals/javatypes.ye#L627)

**Disposition:** Its RHS references `Block` and uses `'finally'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Finally
:	'finally' Block
;
```

### 159. `TryWithResourcesStatement` — J

[`javatypes.ye`, line 631](../Proposals/javatypes.ye#L631)

**Disposition:** Its RHS references `ResourceSpecification`, `Block`, `Catches`, `Finally` and uses `'try'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
TryWithResourcesStatement
:	'try' ResourceSpecification Block [ Catches ] [ Finally ]
;
```

### 160. `ResourceSpecification` — J

[`javatypes.ye`, line 635](../Proposals/javatypes.ye#L635)

**Disposition:** Its RHS references `ResourceList` and uses `'('`, `';'`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ResourceSpecification
:	'(' ResourceList [ ';' ] ')'
;
```

### 161. `ResourceList` — J

[`javatypes.ye`, line 639](../Proposals/javatypes.ye#L639)

**Disposition:** Its RHS references `Resource` and uses `';'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ResourceList
:	Resource { ';' Resource }
;
```

### 162. `Resource` — J

[`javatypes.ye`, line 643](../Proposals/javatypes.ye#L643)

**Disposition:** Its RHS references `VariableModifier`, `UnannType`, `VariableDeclaratorId`, `Expression` and uses `'='`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Resource
:	{ VariableModifier } UnannType VariableDeclaratorId '=' Expression
;
```

### 163. `Primary` — J

[`javatypes.ye`, line 649](../Proposals/javatypes.ye#L649)

**Disposition:** Its RHS references `PrimaryNoNewArray`, `ArrayCreationExpression`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Primary
:	PrimaryNoNewArray
|	ArrayCreationExpression
;
```

### 164. `PrimaryNoNewArray` — J

[`javatypes.ye`, line 654](../Proposals/javatypes.ye#L654)

**Disposition:** Its RHS references `Literal`, `TypeName`, `Expression`, `ClassInstanceCreationExpression` and uses `'['`, `']'`, `'.'`, `'class'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
PrimaryNoNewArray
:	Literal
|	TypeName { '[' ']' } '.' 'class'
|	'void' '.' 'class'
|	'this'
|	TypeName '.' 'this'
|	'(' Expression ')'
|	ClassInstanceCreationExpression
|	FieldAccess
|	ArrayAccess
|	MethodInvocation
|	MethodReference
;
```

### 165. `ClassInstanceCreationExpression` — J

[`javatypes.ye`, line 668](../Proposals/javatypes.ye#L668)

**Disposition:** Its RHS references `TypeArguments`, `Annotation`, `Identifier`, `TypeArgumentsOrDiamond` and uses `'new'`, `'('`, `')'`, `'.'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ClassInstanceCreationExpression
:	'new' [ TypeArguments ] { Annotation } Identifier [ TypeArgumentsOrDiamond ] '(' [ ArgumentList ] ')' [ ClassBody ]
|	ExpressionName '.' 'new' [ TypeArguments ] { Annotation } Identifier [ TypeArgumentsOrDiamond ] '(' [ ArgumentList ] ')' [ ClassBody ]
|	Primary '.' 'new' [ TypeArguments ] { Annotation } Identifier [ TypeArgumentsOrDiamond ] '(' [ ArgumentList ] ')' [ ClassBody ]
;
```

### 166. `TypeArgumentsOrDiamond` — J

[`javatypes.ye`, line 674](../Proposals/javatypes.ye#L674)

**Disposition:** Its RHS references `TypeArguments` and uses `'<'`, `'>'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
TypeArgumentsOrDiamond
:	TypeArguments
|	'<' '>'
;
```

### 167. `FieldAccess` — J

[`javatypes.ye`, line 679](../Proposals/javatypes.ye#L679)

**Disposition:** Its RHS references `Primary`, `Identifier`, `TypeName` and uses `'.'`, `'super'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
FieldAccess
:	Primary '.' Identifier
|	'super' '.' Identifier
|	TypeName '.' 'super' '.' Identifier
;
```

### 168. `ArrayAccess` — J

[`javatypes.ye`, line 685](../Proposals/javatypes.ye#L685)

**Disposition:** Its RHS references `ExpressionName`, `Expression`, `PrimaryNoNewArray` and uses `'['`, `']'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ArrayAccess
:	ExpressionName '[' Expression ']'
|	PrimaryNoNewArray '[' Expression ']'
;
```

### 169. `MethodInvocation` — J

[`javatypes.ye`, line 690](../Proposals/javatypes.ye#L690)

**Disposition:** Its RHS references `MethodName`, `ArgumentList`, `TypeName`, `TypeArguments` and uses `'('`, `')'`, `'.'`, `'super'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
MethodInvocation
:	MethodName '(' [ ArgumentList ] ')'
|	TypeName '.' [ TypeArguments ] Identifier '(' [ ArgumentList ] ')'
|	ExpressionName '.' [ TypeArguments ] Identifier '(' [ ArgumentList ] ')'
|	Primary '.' [ TypeArguments ] Identifier '(' [ ArgumentList ] ')'
|	'super' '.' [ TypeArguments ] Identifier '(' [ ArgumentList ] ')'
|	TypeName '.' 'super' '.' [ TypeArguments ] Identifier '(' [ ArgumentList ] ')'
;
```

### 170. `ArgumentList` — J

[`javatypes.ye`, line 699](../Proposals/javatypes.ye#L699)

**Disposition:** Its RHS references `Expression` and uses `','`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ArgumentList
:	Expression { ',' Expression }
;
```

### 171. `MethodReference` — J

[`javatypes.ye`, line 703](../Proposals/javatypes.ye#L703)

**Disposition:** Its RHS references `ExpressionName`, `TypeArguments`, `Identifier`, `ReferenceType` and uses `'::'`, `'super'`, `'.'`, `'new'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
MethodReference
:	ExpressionName '::' [ TypeArguments ] Identifier
|	ReferenceType '::' [ TypeArguments ] Identifier
|	Primary '::' [ TypeArguments ] Identifier
|	'super' '::' [ TypeArguments ] Identifier
|	TypeName '.' 'super' '::' [ TypeArguments ] Identifier
|	ClassType '::' [ TypeArguments ] 'new'
|	ArrayType '::' 'new'
;
```

### 172. `ArrayCreationExpression` — J

[`javatypes.ye`, line 713](../Proposals/javatypes.ye#L713)

**Disposition:** Its RHS references `PrimitiveType`, `DimExprs`, `Dims`, `ClassOrInterfaceType` and uses `'new'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ArrayCreationExpression
:	'new' PrimitiveType DimExprs [ Dims ]
|	'new' ClassOrInterfaceType DimExprs [ Dims ]
|	'new' PrimitiveType Dims ArrayInitializer
|	'new' ClassOrInterfaceType Dims ArrayInitializer
;
```

### 173. `DimExprs` — J

[`javatypes.ye`, line 720](../Proposals/javatypes.ye#L720)

**Disposition:** Its RHS references `DimExpr`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
DimExprs
:	DimExpr { DimExpr }
;
```

### 174. `DimExpr` — J

[`javatypes.ye`, line 724](../Proposals/javatypes.ye#L724)

**Disposition:** Its RHS references `Annotation`, `Expression` and uses `'['`, `']'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
DimExpr
:	{ Annotation } '[' Expression ']'
;
```

### 175. `ConstantExpression` — J

[`javatypes.ye`, line 728](../Proposals/javatypes.ye#L728)

**Disposition:** Its RHS references `Expression`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ConstantExpression
:	Expression
;
```

### 176. `Expression` — J

[`javatypes.ye`, line 732](../Proposals/javatypes.ye#L732)

**Disposition:** Its RHS references `LambdaExpression`, `AssignmentExpression`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Expression
:	LambdaExpression
|	AssignmentExpression
;
```

### 177. `LambdaExpression` — J

[`javatypes.ye`, line 737](../Proposals/javatypes.ye#L737)

**Disposition:** Its RHS references `LambdaParameters`, `LambdaBody` and uses `'->'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
LambdaExpression
:	LambdaParameters '->' LambdaBody
;
```

### 178. `LambdaParameters` — J

[`javatypes.ye`, line 741](../Proposals/javatypes.ye#L741)

**Disposition:** Its RHS references `Identifier`, `FormalParameterList`, `InferredFormalParameterList` and uses `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
LambdaParameters
:	Identifier
|	'(' [ FormalParameterList ] ')'
|	'(' InferredFormalParameterList ')'
;
```

### 179. `InferredFormalParameterList` — J

[`javatypes.ye`, line 747](../Proposals/javatypes.ye#L747)

**Disposition:** Its RHS references `Identifier` and uses `','`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
InferredFormalParameterList
:	Identifier { ',' Identifier }
;
```

### 180. `LambdaBody` — J

[`javatypes.ye`, line 751](../Proposals/javatypes.ye#L751)

**Disposition:** Its RHS references `Expression`, `Block`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
LambdaBody
:	Expression
|	Block
;
```

### 181. `AssignmentExpression` — J

[`javatypes.ye`, line 756](../Proposals/javatypes.ye#L756)

**Disposition:** Its RHS references `ConditionalExpression`, `Assignment`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AssignmentExpression
:	ConditionalExpression
|	Assignment
;
```

### 182. `Assignment` — J

[`javatypes.ye`, line 761](../Proposals/javatypes.ye#L761)

**Disposition:** Its RHS references `LeftHandSide`, `AssignmentOperator`, `Expression`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Assignment
:	LeftHandSide AssignmentOperator Expression
;
```

### 183. `LeftHandSide` — J

[`javatypes.ye`, line 765](../Proposals/javatypes.ye#L765)

**Disposition:** Its RHS references `ExpressionName`, `FieldAccess`, `ArrayAccess`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
LeftHandSide
:	ExpressionName
|	FieldAccess
|	ArrayAccess
;
```

### 184. `AssignmentOperator` — J

[`javatypes.ye`, line 771](../Proposals/javatypes.ye#L771)

**Disposition:** Its RHS uses `'='`, `'*='`, `'/='`, `'%='`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AssignmentOperator
:	'='
|	'*='
|	'/='
|	'%='
|	'+='
|	'-='
|	'<<='
|	'>>='
|	'>>>='
|	'&='
|	'^='
|	'|='
;
```

### 185. `ConditionalExpression` — J

[`javatypes.ye`, line 786](../Proposals/javatypes.ye#L786)

**Disposition:** Its RHS references `ConditionalOrExpression`, `Expression`, `ConditionalExpression` and uses `'?'`, `':'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ConditionalExpression
:	ConditionalOrExpression
|	ConditionalOrExpression '?' Expression ':' ConditionalExpression
;
```

### 186. `ConditionalOrExpression` — J

[`javatypes.ye`, line 791](../Proposals/javatypes.ye#L791)

**Disposition:** Its RHS references `ConditionalAndExpression`, `ConditionalOrExpression` and uses `'||'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ConditionalOrExpression
:	ConditionalAndExpression
|	ConditionalOrExpression '||' ConditionalAndExpression
;
```

### 187. `ConditionalAndExpression` — J

[`javatypes.ye`, line 796](../Proposals/javatypes.ye#L796)

**Disposition:** Its RHS references `InclusiveOrExpression`, `ConditionalAndExpression` and uses `'&&'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ConditionalAndExpression
:	InclusiveOrExpression
|	ConditionalAndExpression '&&' InclusiveOrExpression
;
```

### 188. `InclusiveOrExpression` — J

[`javatypes.ye`, line 801](../Proposals/javatypes.ye#L801)

**Disposition:** Its RHS references `ExclusiveOrExpression`, `InclusiveOrExpression` and uses `'|'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
InclusiveOrExpression
:	ExclusiveOrExpression
|	InclusiveOrExpression '|' ExclusiveOrExpression
;
```

### 189. `ExclusiveOrExpression` — J

[`javatypes.ye`, line 806](../Proposals/javatypes.ye#L806)

**Disposition:** Its RHS references `AndExpression`, `ExclusiveOrExpression` and uses `'^'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ExclusiveOrExpression
:	AndExpression
|	ExclusiveOrExpression '^' AndExpression
;
```

### 190. `AndExpression` — J

[`javatypes.ye`, line 811](../Proposals/javatypes.ye#L811)

**Disposition:** Its RHS references `EqualityExpression`, `AndExpression` and uses `'&'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AndExpression
:	EqualityExpression
|	AndExpression '&' EqualityExpression
;
```

### 191. `EqualityExpression` — J

[`javatypes.ye`, line 816](../Proposals/javatypes.ye#L816)

**Disposition:** Its RHS references `RelationalExpression`, `EqualityExpression` and uses `'=='`, `'!='`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
EqualityExpression
:	RelationalExpression
|	EqualityExpression '==' RelationalExpression
|	EqualityExpression '!=' RelationalExpression
;
```

### 192. `RelationalExpression` — J

[`javatypes.ye`, line 822](../Proposals/javatypes.ye#L822)

**Disposition:** Its RHS references `ShiftExpression`, `RelationalExpression`, `ReferenceType` and uses `'<'`, `'>'`, `'<='`, `'>='`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
RelationalExpression
:	ShiftExpression
|	RelationalExpression '<' ShiftExpression
|	RelationalExpression '>' ShiftExpression
|	RelationalExpression '<=' ShiftExpression
|	RelationalExpression '>=' ShiftExpression
|	RelationalExpression 'instanceof' ReferenceType
;
```

### 193. `ShiftExpression` — J

[`javatypes.ye`, line 831](../Proposals/javatypes.ye#L831)

**Disposition:** Its RHS references `AdditiveExpression`, `ShiftExpression` and uses `'<<'`, `'>>'`, `'>>>'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ShiftExpression
:	AdditiveExpression
|	ShiftExpression '<<' AdditiveExpression
|	ShiftExpression '>>' AdditiveExpression
|	ShiftExpression '>>>' AdditiveExpression
;
```

### 194. `AdditiveExpression` — J

[`javatypes.ye`, line 838](../Proposals/javatypes.ye#L838)

**Disposition:** Its RHS references `MultiplicativeExpression`, `AdditiveExpression` and uses `'+'`, `'-'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AdditiveExpression
:	MultiplicativeExpression
|	AdditiveExpression '+' MultiplicativeExpression
|	AdditiveExpression '-' MultiplicativeExpression
;
```

### 195. `MultiplicativeExpression` — J

[`javatypes.ye`, line 844](../Proposals/javatypes.ye#L844)

**Disposition:** Its RHS references `UnaryExpression`, `MultiplicativeExpression` and uses `'*'`, `'/'`, `'%'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
MultiplicativeExpression
:	UnaryExpression
|	MultiplicativeExpression '*' UnaryExpression
|	MultiplicativeExpression '/' UnaryExpression
|	MultiplicativeExpression '%' UnaryExpression
;
```

### 196. `UnaryExpression` — J

[`javatypes.ye`, line 851](../Proposals/javatypes.ye#L851)

**Disposition:** Its RHS references `PreIncrementExpression`, `PreDecrementExpression`, `UnaryExpression`, `UnaryExpressionNotPlusMinus` and uses `'+'`, `'-'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
UnaryExpression
:	PreIncrementExpression
|	PreDecrementExpression
|	'+' UnaryExpression
|	'-' UnaryExpression
|	UnaryExpressionNotPlusMinus
;
```

### 197. `PreIncrementExpression` — J

[`javatypes.ye`, line 859](../Proposals/javatypes.ye#L859)

**Disposition:** Its RHS references `UnaryExpression` and uses `'++'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
PreIncrementExpression
:	'++' UnaryExpression
;
```

### 198. `PreDecrementExpression` — J

[`javatypes.ye`, line 863](../Proposals/javatypes.ye#L863)

**Disposition:** Its RHS references `UnaryExpression` and uses `'--'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
PreDecrementExpression
:	'--' UnaryExpression
;
```

### 199. `UnaryExpressionNotPlusMinus` — J

[`javatypes.ye`, line 867](../Proposals/javatypes.ye#L867)

**Disposition:** Its RHS references `PostfixExpression`, `UnaryExpression`, `CastExpression` and uses `'~'`, `'!'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
UnaryExpressionNotPlusMinus
:	PostfixExpression
|	'~' UnaryExpression
|	'!' UnaryExpression
|	CastExpression
;
```

### 200. `PostfixExpression` — J

[`javatypes.ye`, line 874](../Proposals/javatypes.ye#L874)

**Disposition:** Its RHS references `Primary`, `ExpressionName`, `PostIncrementExpression`, `PostDecrementExpression`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
PostfixExpression
:	Primary
|	ExpressionName
|	PostIncrementExpression
|	PostDecrementExpression
;
```

### 201. `PostIncrementExpression` — J

[`javatypes.ye`, line 881](../Proposals/javatypes.ye#L881)

**Disposition:** Its RHS references `PostfixExpression` and uses `'++'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
PostIncrementExpression
:	PostfixExpression '++'
;
```

### 202. `PostDecrementExpression` — J

[`javatypes.ye`, line 885](../Proposals/javatypes.ye#L885)

**Disposition:** Its RHS references `PostfixExpression` and uses `'--'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
PostDecrementExpression
:	PostfixExpression '--'
;
```

### 203. `CastExpression` — J

[`javatypes.ye`, line 889](../Proposals/javatypes.ye#L889)

**Disposition:** Its RHS references `PrimitiveType`, `UnaryExpression`, `ReferenceType`, `AdditionalBound` and uses `'('`, `')'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
CastExpression
:	'(' PrimitiveType ')' UnaryExpression
|	'(' ReferenceType { AdditionalBound } ')' UnaryExpressionNotPlusMinus
|	'(' ReferenceType { AdditionalBound } ')' LambdaExpression
;
```

### 204. `TypeName` — J

[`javatypes.ye`, line 897](../Proposals/javatypes.ye#L897)

**Disposition:** Its RHS references `Identifier`, `PackageOrTypeName` and uses `'.'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
TypeName
:	Identifier
|	PackageOrTypeName '.' Identifier
;
```

### 205. `PackageOrTypeName` — J

[`javatypes.ye`, line 902](../Proposals/javatypes.ye#L902)

**Disposition:** Its RHS references `Identifier`, `PackageOrTypeName` and uses `'.'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
PackageOrTypeName
:	Identifier
|	PackageOrTypeName '.' Identifier
;
```

### 206. `ExpressionName` — J

[`javatypes.ye`, line 907](../Proposals/javatypes.ye#L907)

**Disposition:** Its RHS references `Identifier`, `AmbiguousName` and uses `'.'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ExpressionName
:	Identifier
|	AmbiguousName '.' Identifier
;
```

### 207. `MethodName` — J

[`javatypes.ye`, line 912](../Proposals/javatypes.ye#L912)

**Disposition:** Its RHS references `Identifier`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
MethodName
:	Identifier
;
```

### 208. `AmbiguousName` — J

[`javatypes.ye`, line 916](../Proposals/javatypes.ye#L916)

**Disposition:** Its RHS references `Identifier`, `AmbiguousName` and uses `'.'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AmbiguousName
:	Identifier
|	AmbiguousName '.' Identifier
;
```

### 209. `SimpleTypeName` — J

[`javatypes.ye`, line 923](../Proposals/javatypes.ye#L923)

**Disposition:** Its RHS references `Identifier`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
SimpleTypeName
:	Identifier
;
```

### 210. `TypeParameterModifier` — J

[`javatypes.ye`, line 927](../Proposals/javatypes.ye#L927)

**Disposition:** Its RHS references `Annotation`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
TypeParameterModifier
:	Annotation
;
```

### 211. `Type` — J / U

[`javatypes.ye`, line 934](../Proposals/javatypes.ye#L934)

**Disposition:** Its RHS references `PrimitiveType`, `ReferenceType`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Type
:	PrimitiveType
|	ReferenceType
;
```

### 212. `PrimitiveType` — J

[`javatypes.ye`, line 939](../Proposals/javatypes.ye#L939)

**Disposition:** Its RHS references `Annotation`, `NumericType` and uses `'boolean'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
PrimitiveType
:	{ Annotation } NumericType
|	{ Annotation } 'boolean'
;
```

### 213. `NumericType` — J

[`javatypes.ye`, line 944](../Proposals/javatypes.ye#L944)

**Disposition:** Its RHS references `IntegralType`, `FloatingPointType`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
NumericType
:	IntegralType
|	FloatingPointType
;
```

### 214. `IntegralType` — J

[`javatypes.ye`, line 949](../Proposals/javatypes.ye#L949)

**Disposition:** Its RHS uses `'byte'`, `'short'`, `'int'`, `'long'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
IntegralType
:	'byte'
|	'short'
|	'int'
|	'long'
|	'char'
;
```

### 215. `FloatingPointType` — J

[`javatypes.ye`, line 957](../Proposals/javatypes.ye#L957)

**Disposition:** Its RHS uses `'float'`, `'double'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
FloatingPointType
:	'float'
|	'double'
;
```

### 216. `ReferenceType` — J

[`javatypes.ye`, line 962](../Proposals/javatypes.ye#L962)

**Disposition:** Its RHS references `ClassOrInterfaceType`, `TypeVariable`, `ArrayType`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ReferenceType
:	ClassOrInterfaceType
|	TypeVariable
|	ArrayType
;
```

### 217. `ClassOrInterfaceType` — J

[`javatypes.ye`, line 968](../Proposals/javatypes.ye#L968)

**Disposition:** Its RHS references `ClassType`, `InterfaceType`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ClassOrInterfaceType
:	ClassType
|	InterfaceType
;
```

### 218. `ClassType` — J

[`javatypes.ye`, line 973](../Proposals/javatypes.ye#L973)

**Disposition:** Its RHS references `Annotation`, `Identifier`, `TypeArguments`, `ClassOrInterfaceType` and uses `'.'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ClassType
:	{ Annotation } Identifier [ TypeArguments ]
|	ClassOrInterfaceType '.' { Annotation } Identifier [ TypeArguments ]
;
```

### 219. `InterfaceType` — J

[`javatypes.ye`, line 978](../Proposals/javatypes.ye#L978)

**Disposition:** Its RHS references `ClassType`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
InterfaceType
:	ClassType
;
```

### 220. `TypeVariable` — J

[`javatypes.ye`, line 982](../Proposals/javatypes.ye#L982)

**Disposition:** Its RHS references `Annotation`, `Identifier`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
TypeVariable
:	{ Annotation } Identifier
;
```

### 221. `ArrayType` — J

[`javatypes.ye`, line 986](../Proposals/javatypes.ye#L986)

**Disposition:** Its RHS references `PrimitiveType`, `Dims`, `ClassOrInterfaceType`, `TypeVariable`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
ArrayType
:	PrimitiveType Dims
|	ClassOrInterfaceType Dims
|	TypeVariable Dims
;
```

### 222. `Dims` — J

[`javatypes.ye`, line 992](../Proposals/javatypes.ye#L992)

**Disposition:** Its RHS references `Annotation` and uses `'['`, `']'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Dims
:	{ Annotation } '[' ']' { { Annotation } '[' ']' }
;
```

### 223. `TypeParameter` — J

[`javatypes.ye`, line 996](../Proposals/javatypes.ye#L996)

**Disposition:** Its RHS references `TypeParameterModifier`, `Identifier`, `TypeBound`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
TypeParameter
:	{ TypeParameterModifier } Identifier [ TypeBound ]
;
```

### 224. `TypeBound` — J

[`javatypes.ye`, line 1000](../Proposals/javatypes.ye#L1000)

**Disposition:** Its RHS references `TypeVariable`, `ClassOrInterfaceType`, `AdditionalBound` and uses `'extends'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
TypeBound
:	'extends' TypeVariable
|	'extends' ClassOrInterfaceType { AdditionalBound }
;
```

### 225. `AdditionalBound` — J

[`javatypes.ye`, line 1005](../Proposals/javatypes.ye#L1005)

**Disposition:** Its RHS references `InterfaceType` and uses `'&'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
AdditionalBound
:	'&' InterfaceType
;
```

### 226. `TypeArguments` — J

[`javatypes.ye`, line 1009](../Proposals/javatypes.ye#L1009)

**Disposition:** Its RHS references `TypeArgumentList` and uses `'<'`, `'>'`. The angle-bracket form conflicts with DEC-011's square-bracket templates.

```text
TypeArguments
:	'<' TypeArgumentList '>'
;
```

### 227. `TypeArgumentList` — J

[`javatypes.ye`, line 1013](../Proposals/javatypes.ye#L1013)

**Disposition:** Its RHS references `TypeArgument` and uses `','`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
TypeArgumentList
:	TypeArgument { ',' TypeArgument }
;
```

### 228. `TypeArgument` — J

[`javatypes.ye`, line 1017](../Proposals/javatypes.ye#L1017)

**Disposition:** Its RHS references `ReferenceType`, `Wildcard`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
TypeArgument
:	ReferenceType
|	Wildcard
;
```

### 229. `Wildcard` — J

[`javatypes.ye`, line 1022](../Proposals/javatypes.ye#L1022)

**Disposition:** Its RHS references `Annotation`, `WildcardBounds` and uses `'?'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
Wildcard
:	{ Annotation } '?' [ WildcardBounds ]
;
```

### 230. `WildcardBounds` — J

[`javatypes.ye`, line 1026](../Proposals/javatypes.ye#L1026)

**Disposition:** Its RHS references `ReferenceType` and uses `'extends'`, `'super'`. DEC-019 adopts the object model, not this Java-derived rule; DEC-076 uses the generic parser model.

```text
WildcardBounds
:	'extends' ReferenceType
|	'super' ReferenceType
;
```

<!-- markdownlint-enable MD010 -->
