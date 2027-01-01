# Experimental EBNF Mermaid diagrams

Generated from [Experimental.ebnf](./Experimental.ebnf), alongside the [HTML railroad reference](./Experimental-railroad.html). Each named source production has a diagram; references defined by another EBNF file link to its railroad reference.

## Legend

- Blue rounded nodes are literal terminals.
- Purple nodes are pseudo-terminals.
- Green nodes reference productions defined in this EBNF file.
- Blue-violet nodes reference productions defined in another EBNF file.
- Dashed amber nodes are undefined references.
- `root` in the index marks a production not referenced by another production.
- Optional paths show a `skip` bypass; repetition loops show `zero` and
  `repeat` edges to represent zero or more occurrences.
- `Start` and `End` mark each production's entry and exit.

No undefined references.

No external references.



## Production index (191)

- [`AccessorDeclaration`](#AccessorDeclaration)
- [`AdditiveExpression`](#AdditiveExpression)
- [`Argument`](#Argument)
- [`Arguments`](#Arguments)
- [`ArrayBindingPattern`](#ArrayBindingPattern)
- [`ArrayElement`](#ArrayElement)
- [`ArrayLiteral`](#ArrayLiteral)
- [`ArrowFunction`](#ArrowFunction)
- [`Assignment`](#Assignment)
- [`AssignmentExpression`](#AssignmentExpression)
- [`AssignmentOperator`](#AssignmentOperator)
- [`BigIntLiteral`](#BigIntLiteral)
- [`BinaryExpression`](#BinaryExpression)
- [`BindingElement`](#BindingElement)
- [`BindingIdentifier`](#BindingIdentifier)
- [`BindingName`](#BindingName)
- [`BindingPattern`](#BindingPattern)
- [`BindingProperty`](#BindingProperty)
- [`BitwiseAndExpression`](#BitwiseAndExpression)
- [`BitwiseOrExpression`](#BitwiseOrExpression)
- [`BitwiseXorExpression`](#BitwiseXorExpression)
- [`Block`](#Block)
- [`BooleanLiteral`](#BooleanLiteral)
- [`BreakStatement`](#BreakStatement)
- [`CallSignature`](#CallSignature)
- [`CallSuffix`](#CallSuffix)
- [`CaseClause`](#CaseClause)
- [`CatchClause`](#CatchClause)
- [`ClassBody`](#ClassBody)
- [`ClassDeclaration`](#ClassDeclaration)
- [`ClassElement`](#ClassElement)
- [`ClassExpression`](#ClassExpression)
- [`ClassHeritage`](#ClassHeritage)
- [`ClassStaticBlock`](#ClassStaticBlock)
- [`ConciseBody`](#ConciseBody)
- [`ConditionalExpression`](#ConditionalExpression)
- [`ConditionalType`](#ConditionalType)
- [`Constraint`](#Constraint)
- [`ConstructorDeclaration`](#ConstructorDeclaration)
- [`ConstructSignature`](#ConstructSignature)
- [`ContinueStatement`](#ContinueStatement)
- [`DebuggerStatement`](#DebuggerStatement)
- [`Declaration`](#Declaration)
- [`DecoratedClassExpression`](#DecoratedClassExpression)
- [`Decorator`](#Decorator)
- [`DecoratorList`](#DecoratorList)
- [`DefaultClause`](#DefaultClause)
- [`DoStatement`](#DoStatement)
- [`ElementAccess`](#ElementAccess)
- [`EmptyStatement`](#EmptyStatement)
- [`EndOfFile`](#EndOfFile)
- [`EntityName`](#EntityName)
- [`EnumDeclaration`](#EnumDeclaration)
- [`EnumMember`](#EnumMember)
- [`EqualityExpression`](#EqualityExpression)
- [`ExponentiationExpression`](#ExponentiationExpression)
- [`ExportDeclaration`](#ExportDeclaration)
- [`ExportSpecifier`](#ExportSpecifier)
- [`Expression`](#Expression)
- [`ExpressionOrLabeledStatement`](#ExpressionOrLabeledStatement)
- [`FinallyClause`](#FinallyClause)
- [`ForInitializer`](#ForInitializer)
- [`ForStatement`](#ForStatement)
- [`FunctionBody`](#FunctionBody)
- [`FunctionBodyOrSemicolon`](#FunctionBodyOrSemicolon)
- [`FunctionDeclaration`](#FunctionDeclaration)
- [`FunctionExpression`](#FunctionExpression)
- [`FunctionOrConstructorType`](#FunctionOrConstructorType)
- [`Identifier`](#Identifier)
- [`IdentifierName`](#IdentifierName)
- [`IdentifierReference`](#IdentifierReference)
- [`IfStatement`](#IfStatement)
- [`ImportAttribute`](#ImportAttribute)
- [`ImportAttributes`](#ImportAttributes)
- [`ImportAttributesBody`](#ImportAttributesBody)
- [`ImportClause`](#ImportClause)
- [`ImportDeclaration`](#ImportDeclaration)
- [`ImportEqualsDeclaration`](#ImportEqualsDeclaration)
- [`ImportPhase`](#ImportPhase)
- [`ImportSpecifier`](#ImportSpecifier)
- [`ImportType`](#ImportType)
- [`IndexSignature`](#IndexSignature)
- [`InterfaceDeclaration`](#InterfaceDeclaration)
- [`IntersectionType`](#IntersectionType)
- [`JSDocType`](#JSDocType) (root)
- [`JsxAttribute`](#JsxAttribute)
- [`JsxAttributeName`](#JsxAttributeName)
- [`JsxAttributes`](#JsxAttributes)
- [`JsxAttributeValue`](#JsxAttributeValue)
- [`JsxChild`](#JsxChild)
- [`JsxElement`](#JsxElement)
- [`JsxElementName`](#JsxElementName)
- [`JsxIdentifier`](#JsxIdentifier)
- [`JsxNamespacedName`](#JsxNamespacedName)
- [`JsxSelfClosingElement`](#JsxSelfClosingElement)
- [`JsxSpreadAttribute`](#JsxSpreadAttribute)
- [`JsxTagName`](#JsxTagName)
- [`JsxText`](#JsxText)
- [`KeywordType`](#KeywordType)
- [`LeftHandSideExpression`](#LeftHandSideExpression)
- [`Literal`](#Literal)
- [`LiteralType`](#LiteralType)
- [`LogicalAndExpression`](#LogicalAndExpression)
- [`MappedType`](#MappedType)
- [`MemberExpression`](#MemberExpression)
- [`MemberSuffix`](#MemberSuffix)
- [`MetaProperty`](#MetaProperty)
- [`MethodDeclaration`](#MethodDeclaration)
- [`MethodSignature`](#MethodSignature)
- [`Modifier`](#Modifier)
- [`ModifierList`](#ModifierList)
- [`ModuleBlock`](#ModuleBlock)
- [`ModuleDeclaration`](#ModuleDeclaration)
- [`ModuleExportName`](#ModuleExportName)
- [`ModuleSpecifier`](#ModuleSpecifier)
- [`MultiplicativeExpression`](#MultiplicativeExpression)
- [`NamedExports`](#NamedExports)
- [`NamedImports`](#NamedImports)
- [`NamespaceImport`](#NamespaceImport)
- [`NoLineTerminator`](#NoLineTerminator)
- [`NonArrayType`](#NonArrayType)
- [`NonNullSuffix`](#NonNullSuffix)
- [`NoSubstitutionTemplate`](#NoSubstitutionTemplate)
- [`NullLiteral`](#NullLiteral)
- [`NumericLiteral`](#NumericLiteral)
- [`ObjectBindingPattern`](#ObjectBindingPattern)
- [`ObjectLiteral`](#ObjectLiteral)
- [`ObjectLiteralElement`](#ObjectLiteralElement)
- [`ObjectMethod`](#ObjectMethod)
- [`ObjectType`](#ObjectType)
- [`OptionalPropertyOrElement`](#OptionalPropertyOrElement)
- [`Parameter`](#Parameter)
- [`ParameterModifier`](#ParameterModifier)
- [`ParameterModifierList`](#ParameterModifierList)
- [`Parameters`](#Parameters)
- [`ParenthesizedType`](#ParenthesizedType)
- [`PostfixType`](#PostfixType)
- [`PostfixTypeSuffix`](#PostfixTypeSuffix)
- [`PrimaryExpression`](#PrimaryExpression)
- [`PrivateIdentifier`](#PrivateIdentifier)
- [`PropertyAccess`](#PropertyAccess)
- [`PropertyAssignment`](#PropertyAssignment)
- [`PropertyDeclaration`](#PropertyDeclaration)
- [`PropertyName`](#PropertyName)
- [`PropertySignature`](#PropertySignature)
- [`RegularExpressionLiteral`](#RegularExpressionLiteral)
- [`RelationalExpression`](#RelationalExpression)
- [`RelationalOperator`](#RelationalOperator)
- [`ReturnStatement`](#ReturnStatement)
- [`ReturnType`](#ReturnType)
- [`ShiftExpression`](#ShiftExpression)
- [`ShortCircuitExpression`](#ShortCircuitExpression)
- [`ShorthandProperty`](#ShorthandProperty)
- [`SourceFile`](#SourceFile) (root)
- [`Statement`](#Statement)
- [`StatementEnd`](#StatementEnd)
- [`StringLiteral`](#StringLiteral)
- [`SwitchStatement`](#SwitchStatement)
- [`TaggedTemplate`](#TaggedTemplate)
- [`TemplateHead`](#TemplateHead)
- [`TemplateLiteral`](#TemplateLiteral)
- [`TemplateLiteralType`](#TemplateLiteralType)
- [`TemplateMiddle`](#TemplateMiddle)
- [`TemplateTail`](#TemplateTail)
- [`ThrowStatement`](#ThrowStatement)
- [`TryStatement`](#TryStatement)
- [`TupleElement`](#TupleElement)
- [`TupleType`](#TupleType)
- [`Type`](#Type)
- [`TypeAliasDeclaration`](#TypeAliasDeclaration)
- [`TypeAnnotation`](#TypeAnnotation)
- [`TypeArguments`](#TypeArguments)
- [`TypeAssertionOperator`](#TypeAssertionOperator)
- [`TypeMember`](#TypeMember)
- [`TypeMemberEnd`](#TypeMemberEnd)
- [`TypeOperatorOrPostfixType`](#TypeOperatorOrPostfixType)
- [`TypeOrTypePredicate`](#TypeOrTypePredicate)
- [`TypeParameter`](#TypeParameter)
- [`TypeParameters`](#TypeParameters)
- [`TypePredicate`](#TypePredicate)
- [`TypeQuery`](#TypeQuery)
- [`TypeReference`](#TypeReference)
- [`UnaryExpression`](#UnaryExpression)
- [`UnionType`](#UnionType)
- [`UpdateExpression`](#UpdateExpression)
- [`VariableDeclaration`](#VariableDeclaration)
- [`VariableDeclarationList`](#VariableDeclarationList)
- [`VariableStatement`](#VariableStatement)
- [`WhileStatement`](#WhileStatement)
- [`WithStatement`](#WithStatement)
- [`YieldExpression`](#YieldExpression)

## SourceFile

[Source production](./Experimental.ebnf)

```text
TypeScript parser grammar in ISO/IEC 14977:1996(E) EBNF.

This describes syntactically valid source forms represented by parser.go.
It intentionally excludes parser error-recovery productions and later
semantic restrictions (for example, modifier placement and assignability).
Lexical tokens are supplied by internal/scanner; lexical rules below name
those tokens and use ISO special sequences for Unicode and escape details.
Scanner lexical goals determine regular-expression, template, and JSX
tokenization; these context-sensitive token boundaries are not expanded here.
JSON parse mode and JSDoc comment/tag structure are not TypeScript source;
the JSDoc type annotation form used by this parser is included below.

ISO notation: juxtaposition is written with ",", alternatives with "|",
optionality with "[ ... ]", repetition with "{ ... }", and comments with
the ISO comment delimiters. Whitespace and comments between tokens are
ignored except where a no-line-terminator constraint is stated. A semicolon
may be explicit or supplied by ECMAScript automatic semicolon insertion (ASI).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
junction2((+))
node3["Statement"]
node4["EndOfFile"]
startNode -->|zero| junction0
startNode --> junction1
junction1 --> node3
node3 --> junction2
junction2 -->|repeat| junction1
junction2 --> junction0
junction0 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3,node4 production;
class junction0,junction1,junction2 junction;
```

## Statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Declaration"]
node1["Block"]
node2["EmptyStatement"]
node3["VariableStatement"]
node4["ExpressionOrLabeledStatement"]
node5["IfStatement"]
node6["DoStatement"]
node7["WhileStatement"]
node8["ForStatement"]
node9["ContinueStatement"]
node10["BreakStatement"]
node11["ReturnStatement"]
node12["WithStatement"]
node13["SwitchStatement"]
node14["ThrowStatement"]
node15["TryStatement"]
node16["DebuggerStatement"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
startNode --> node5
node5 --> endNode
startNode --> node6
node6 --> endNode
startNode --> node7
node7 --> endNode
startNode --> node8
node8 --> endNode
startNode --> node9
node9 --> endNode
startNode --> node10
node10 --> endNode
startNode --> node11
node11 --> endNode
startNode --> node12
node12 --> endNode
startNode --> node13
node13 --> endNode
startNode --> node14
node14 --> endNode
startNode --> node15
node15 --> endNode
startNode --> node16
node16 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12,node13,node14,node15,node16 production;
```

## Block

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
junction4((+))
node5["Statement"]
node6(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|zero| junction2
junction0 --> junction3
junction3 --> node5
node5 --> junction4
junction4 -->|repeat| junction3
junction4 --> junction2
junction2 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6 terminal;
class node5 production;
class junction0,junction2,junction3,junction4 junction;
```

## EmptyStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([";"])
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 terminal;
```

## IfStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["if"])
junction2((+))
node3(["("])
junction4((+))
node5["Expression"]
junction6((+))
node7([")"])
junction8((+))
node9["Statement"]
junction10((+))
node11(["else"])
node12["Statement"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 -->|skip| endNode
junction8 --> node11
node11 --> junction10
junction10 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node7,node11 terminal;
class node5,node9,node12 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## DoStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["do"])
junction2((+))
node3["Statement"]
junction4((+))
node5(["while"])
junction6((+))
node7(["("])
junction8((+))
node9["Expression"]
junction10((+))
node11([")"])
node12([";"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node11
node11 --> junction10
junction10 -->|skip| endNode
junction10 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node7,node11,node12 terminal;
class node3,node9 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## WhileStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["while"])
junction2((+))
node3(["("])
junction4((+))
node5["Expression"]
junction6((+))
node7([")"])
node8["Statement"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node7 terminal;
class node5,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## ForStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["for"])
junction2((+))
node3(["await"])
junction4((+))
node5["NoLineTerminator"]
junction6((+))
node7(["("])
junction8((+))
node9["ForInitializer"]
junction10((+))
node11(["of"])
junction12((+))
node13["AssignmentExpression"]
junction14((+))
node15([")"])
node16["Statement"]
junction17((+))
node18(["("])
junction19((+))
node20["ForInitializer"]
junction21((+))
junction22((+))
node23([";"])
junction24((+))
node25["Expression"]
junction26((+))
node27([";"])
node28["Expression"]
junction29((+))
node30(["in"])
node31["Expression"]
junction32((+))
node33(["of"])
node34["AssignmentExpression"]
junction35((+))
node36([")"])
node37["Statement"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 -->|skip| junction8
junction6 --> node9
node9 --> junction8
junction8 --> node11
node11 --> junction10
junction10 --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 --> node16
node16 --> endNode
junction0 --> node18
node18 --> junction17
junction17 -->|skip| junction19
junction17 --> node20
node20 --> junction19
junction19 --> node23
node23 --> junction22
junction22 -->|skip| junction24
junction22 --> node25
node25 --> junction24
junction24 --> node27
node27 --> junction26
junction26 -->|skip| junction21
junction26 --> node28
node28 --> junction21
junction19 --> node30
node30 --> junction29
junction29 --> node31
node31 --> junction21
junction19 --> node33
node33 --> junction32
junction32 --> node34
node34 --> junction21
junction21 --> node36
node36 --> junction35
junction35 --> node37
node37 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node7,node11,node15,node18,node23,node27,node30,node33,node36 terminal;
class node5,node9,node13,node16,node20,node25,node28,node31,node34,node37 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction14,junction17,junction19,junction21,junction22,junction24,junction26,junction29,junction32,junction35 junction;
```

## ForInitializer

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["VariableDeclarationList"]
node1["Expression"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 production;
```

## ContinueStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["continue"])
junction2((+))
junction3((+))
node4["NoLineTerminator"]
node5["Identifier"]
node6["StatementEnd"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 --> node5
node5 --> junction2
junction2 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node4,node5,node6 production;
class junction0,junction2,junction3 junction;
```

## BreakStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["break"])
junction2((+))
junction3((+))
node4["NoLineTerminator"]
node5["Identifier"]
node6["StatementEnd"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 --> node5
node5 --> junction2
junction2 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node4,node5,node6 production;
class junction0,junction2,junction3 junction;
```

## ReturnStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["return"])
junction2((+))
junction3((+))
node4["NoLineTerminator"]
node5["Expression"]
node6["StatementEnd"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 --> node5
node5 --> junction2
junction2 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node4,node5,node6 production;
class junction0,junction2,junction3 junction;
```

## WithStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["with"])
junction2((+))
node3(["("])
junction4((+))
node5["Expression"]
junction6((+))
node7([")"])
node8["Statement"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node7 terminal;
class node5,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## SwitchStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["switch"])
junction2((+))
node3(["("])
junction4((+))
node5["Expression"]
junction6((+))
node7([")"])
junction8((+))
node9(["{"])
junction10((+))
junction11((+))
junction12((+))
node13["CaseClause"]
node14["DefaultClause"]
node15(["}"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 -->|zero| junction10
junction8 --> junction11
junction11 --> node13
node13 --> junction12
junction11 --> node14
node14 --> junction12
junction12 -->|repeat| junction11
junction12 --> junction10
junction10 --> node15
node15 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node7,node9,node15 terminal;
class node5,node13,node14 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction11,junction12 junction;
```

## CaseClause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["case"])
junction2((+))
node3["Expression"]
junction4((+))
node5([":"])
junction6((+))
junction7((+))
node8["Statement"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 -->|zero| endNode
junction4 --> junction6
junction6 --> node8
node8 --> junction7
junction7 -->|repeat| junction6
junction7 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5 terminal;
class node3,node8 production;
class junction0,junction2,junction4,junction6,junction7 junction;
```

## DefaultClause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["default"])
junction2((+))
node3([":"])
junction4((+))
junction5((+))
node6["Statement"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|zero| endNode
junction2 --> junction4
junction4 --> node6
node6 --> junction5
junction5 -->|repeat| junction4
junction5 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3 terminal;
class node6 production;
class junction0,junction2,junction4,junction5 junction;
```

## ThrowStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["throw"])
junction2((+))
node3["NoLineTerminator"]
junction4((+))
node5["Expression"]
node6["StatementEnd"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node3,node5,node6 production;
class junction0,junction2,junction4 junction;
```

## TryStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["try"])
junction2((+))
node3["Block"]
junction4((+))
node5["CatchClause"]
node6["FinallyClause"]
node7["FinallyClause"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 -->|skip| endNode
junction4 --> node6
node6 --> endNode
junction2 --> node7
node7 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node3,node5,node6,node7 production;
class junction0,junction2,junction4 junction;
```

## CatchClause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["catch"])
junction2((+))
junction3((+))
node4(["("])
junction5((+))
node6["VariableDeclaration"]
node7([")"])
node8["Block"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction2
junction2 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4,node7 terminal;
class node6,node8 production;
class junction0,junction2,junction3,junction5 junction;
```

## FinallyClause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["finally"])
node2["Block"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node2 production;
class junction0 junction;
```

## DebuggerStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["debugger"])
node2["StatementEnd"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node2 production;
class junction0 junction;
```

## ExpressionOrLabeledStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["Identifier"]
junction2((+))
node3([":"])
node4["Statement"]
junction5((+))
node6["Expression"]
node7["StatementEnd"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
startNode --> node6
node6 --> junction5
junction5 --> node7
node7 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3 terminal;
class node1,node4,node6,node7 production;
class junction0,junction2,junction5 junction;
```

## StatementEnd

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([";"])
node1["ECMAScript automatic semicolon insertion: before a line terminator, #quot;}#quot;, or end of input, subject to the ECMAScript restricted productions"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 terminal;
class node1 pseudo;
```

## NoLineTerminator

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["no line-terminator character occurs between adjacent terminals"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## Declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["DecoratorList"]
junction2((+))
node3["ModifierList"]
node4["VariableStatement"]
node5["FunctionDeclaration"]
node6["ClassDeclaration"]
node7["InterfaceDeclaration"]
node8["TypeAliasDeclaration"]
node9["EnumDeclaration"]
node10["ModuleDeclaration"]
node11["ImportDeclaration"]
node12["ExportDeclaration"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
junction2 --> node5
node5 --> endNode
junction2 --> node6
node6 --> endNode
junction2 --> node7
node7 --> endNode
junction2 --> node8
node8 --> endNode
junction2 --> node9
node9 --> endNode
junction2 --> node10
node10 --> endNode
junction2 --> node11
node11 --> endNode
junction2 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12 production;
class junction0,junction2 junction;
```

## DecoratorList

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["Decorator"]
junction2((+))
junction3((+))
node4["Decorator"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node4
node4 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4 production;
class junction0,junction2,junction3 junction;
```

## Decorator

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["@"])
node2["LeftHandSideExpression"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node2 production;
class junction0 junction;
```

## ModifierList

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["Modifier"]
junction2((+))
junction3((+))
node4["Modifier"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node4
node4 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4 production;
class junction0,junction2,junction3 junction;
```

## Modifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["abstract"])
node1(["accessor"])
node2(["async"])
node3(["declare"])
node4(["default"])
node5(["export"])
node6(["override"])
node7(["private"])
node8(["protected"])
node9(["public"])
node10(["readonly"])
node11(["static"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
startNode --> node5
node5 --> endNode
startNode --> node6
node6 --> endNode
startNode --> node7
node7 --> endNode
startNode --> node8
node8 --> endNode
startNode --> node9
node9 --> endNode
startNode --> node10
node10 --> endNode
startNode --> node11
node11 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11 terminal;
```

## VariableStatement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["VariableDeclarationList"]
node2["StatementEnd"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2 production;
class junction0 junction;
```

## VariableDeclarationList

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["var"])
node2(["let"])
node3(["const"])
node4(["using"])
junction5((+))
node6(["await"])
junction7((+))
node8["NoLineTerminator"]
node9(["using"])
junction10((+))
node11["VariableDeclaration"]
junction12((+))
junction13((+))
junction14((+))
node15([","])
node16["VariableDeclaration"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
startNode --> node3
node3 --> junction0
startNode --> node4
node4 --> junction0
startNode --> node6
node6 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction0
junction0 --> node11
node11 --> junction10
junction10 -->|zero| endNode
junction10 --> junction12
junction12 --> node15
node15 --> junction14
junction14 --> node16
node16 --> junction13
junction13 -->|repeat| junction12
junction13 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node3,node4,node6,node9,node15 terminal;
class node8,node11,node16 production;
class junction0,junction5,junction7,junction10,junction12,junction13,junction14 junction;
```

## VariableDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["BindingName"]
junction2((+))
node3(["!"])
junction4((+))
node5["TypeAnnotation"]
junction6((+))
node7(["="])
node8["AssignmentExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 -->|skip| endNode
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3,node7 terminal;
class node1,node5,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## BindingName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["BindingIdentifier"]
node1["BindingPattern"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 production;
```

## BindingIdentifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Identifier"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 production;
```

## BindingPattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["ObjectBindingPattern"]
node1["ArrayBindingPattern"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 production;
```

## ObjectBindingPattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["BindingProperty"]
junction5((+))
junction6((+))
junction7((+))
junction8((+))
node9([","])
node10["BindingProperty"]
node11([","])
node12(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction5
junction3 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 -->|repeat| junction6
junction7 --> junction5
junction5 -->|skip| junction2
junction5 --> node11
node11 --> junction2
junction2 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node9,node11,node12 terminal;
class node4,node10 production;
class junction0,junction2,junction3,junction5,junction6,junction7,junction8 junction;
```

## BindingProperty

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
junction2((+))
junction3((+))
node4["PropertyName"]
junction5((+))
node6([":"])
node7["BindingName"]
node8["BindingIdentifier"]
junction9((+))
node10(["="])
node11["AssignmentExpression"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node4
node4 --> junction3
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction2
junction0 --> node8
node8 --> junction2
junction2 -->|skip| endNode
junction2 --> node10
node10 --> junction9
junction9 --> node11
node11 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6,node10 terminal;
class node4,node7,node8,node11 production;
class junction0,junction2,junction3,junction5,junction9 junction;
```

## ArrayBindingPattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
junction3((+))
junction4((+))
junction5((+))
node6["BindingElement"]
node7([","])
junction8((+))
node9["BindingElement"]
node10(["]"])
startNode --> node1
node1 --> junction0
junction0 -->|zero| junction2
junction0 --> junction3
junction3 -->|skip| junction5
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction4
junction4 -->|repeat| junction3
junction4 --> junction2
junction2 -->|skip| junction8
junction2 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node7,node10 terminal;
class node6,node9 production;
class junction0,junction2,junction3,junction4,junction5,junction8 junction;
```

## BindingElement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
junction2((+))
node3["BindingName"]
junction4((+))
node5(["="])
node6["AssignmentExpression"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| endNode
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5 terminal;
class node3,node6 production;
class junction0,junction2,junction4 junction;
```

## FunctionDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["function"])
junction2((+))
node3(["*"])
junction4((+))
node5["BindingIdentifier"]
junction6((+))
node7["TypeParameters"]
junction8((+))
node9["Parameters"]
junction10((+))
node11["ReturnType"]
node12["FunctionBodyOrSemicolon"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 -->|skip| junction6
junction4 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 -->|skip| junction10
junction8 --> node11
node11 --> junction10
junction10 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3 terminal;
class node5,node7,node9,node11,node12 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## FunctionExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2(["async"])
node3["NoLineTerminator"]
junction4((+))
node5(["function"])
junction6((+))
node7(["*"])
junction8((+))
node9["BindingIdentifier"]
junction10((+))
node11["TypeParameters"]
junction12((+))
node13["Parameters"]
junction14((+))
node15["ReturnType"]
node16["FunctionBody"]
startNode -->|skip| junction0
startNode --> node2
node2 --> junction1
junction1 --> node3
node3 --> junction0
junction0 --> node5
node5 --> junction4
junction4 -->|skip| junction6
junction4 --> node7
node7 --> junction6
junction6 -->|skip| junction8
junction6 --> node9
node9 --> junction8
junction8 -->|skip| junction10
junction8 --> node11
node11 --> junction10
junction10 --> node13
node13 --> junction12
junction12 -->|skip| junction14
junction12 --> node15
node15 --> junction14
junction14 --> node16
node16 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node5,node7 terminal;
class node3,node9,node11,node13,node15,node16 production;
class junction0,junction1,junction4,junction6,junction8,junction10,junction12,junction14 junction;
```

## FunctionBodyOrSemicolon

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["FunctionBody"]
node1["StatementEnd"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 production;
```

## FunctionBody

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Block"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 production;
```

## ClassDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["class"])
junction2((+))
node3["BindingIdentifier"]
junction4((+))
node5["TypeParameters"]
junction6((+))
node7["ClassHeritage"]
node8["ClassBody"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 -->|skip| junction6
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node3,node5,node7,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## ClassExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["class"])
junction2((+))
node3["BindingIdentifier"]
junction4((+))
node5["TypeParameters"]
junction6((+))
node7["ClassHeritage"]
node8["ClassBody"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 -->|skip| junction6
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node3,node5,node7,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## DecoratedClassExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["DecoratorList"]
junction2((+))
node3["ModifierList"]
node4["ClassExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node4 production;
class junction0,junction2 junction;
```

## ClassHeritage

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2(["extends"])
junction3((+))
node4["LeftHandSideExpression"]
node5["TypeArguments"]
junction6((+))
node7(["implements"])
junction8((+))
node9["TypeReference"]
junction10((+))
junction11((+))
junction12((+))
node13([","])
node14["TypeReference"]
startNode -->|skip| junction0
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction3 -->|skip| junction0
junction3 --> node5
node5 --> junction0
junction0 -->|skip| endNode
junction0 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 -->|zero| endNode
junction8 --> junction10
junction10 --> node13
node13 --> junction12
junction12 --> node14
node14 --> junction11
junction11 -->|repeat| junction10
junction11 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node7,node13 terminal;
class node4,node5,node9,node14 production;
class junction0,junction1,junction3,junction6,junction8,junction10,junction11,junction12 junction;
```

## ClassBody

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
junction4((+))
node5["ClassElement"]
node6(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|zero| junction2
junction0 --> junction3
junction3 --> node5
node5 --> junction4
junction4 -->|repeat| junction3
junction4 --> junction2
junction2 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6 terminal;
class node5 production;
class junction0,junction2,junction3,junction4 junction;
```

## ClassElement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([";"])
junction1((+))
node2["DecoratorList"]
junction3((+))
node4["ModifierList"]
node5["ClassStaticBlock"]
node6["ConstructorDeclaration"]
node7["AccessorDeclaration"]
node8["IndexSignature"]
node9["MethodDeclaration"]
node10["PropertyDeclaration"]
startNode --> node0
node0 --> endNode
startNode -->|skip| junction1
startNode --> node2
node2 --> junction1
junction1 -->|skip| junction3
junction1 --> node4
node4 --> junction3
junction3 --> node5
node5 --> endNode
junction3 --> node6
node6 --> endNode
junction3 --> node7
node7 --> endNode
junction3 --> node8
node8 --> endNode
junction3 --> node9
node9 --> endNode
junction3 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 terminal;
class node2,node4,node5,node6,node7,node8,node9,node10 production;
class junction1,junction3 junction;
```

## ClassStaticBlock

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["static"])
node2["Block"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node2 production;
class junction0 junction;
```

## ConstructorDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["constructor"])
junction2((+))
node3["TypeParameters"]
junction4((+))
node5["Parameters"]
junction6((+))
node7["ReturnType"]
node8["FunctionBodyOrSemicolon"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 -->|skip| junction6
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node3,node5,node7,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## AccessorDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["get"])
junction2((+))
node3["PropertyName"]
junction4((+))
node5(["("])
junction6((+))
node7([")"])
junction8((+))
node9["ReturnType"]
node10["FunctionBodyOrSemicolon"]
junction11((+))
node12(["set"])
junction13((+))
node14["PropertyName"]
junction15((+))
node16(["("])
junction17((+))
node18["Parameter"]
junction19((+))
node20([")"])
node21["FunctionBodyOrSemicolon"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 -->|skip| junction8
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
startNode --> node12
node12 --> junction11
junction11 --> node14
node14 --> junction13
junction13 --> node16
node16 --> junction15
junction15 -->|skip| junction17
junction15 --> node18
node18 --> junction17
junction17 --> node20
node20 --> junction19
junction19 --> node21
node21 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node7,node12,node16,node20 terminal;
class node3,node9,node10,node14,node18,node21 production;
class junction0,junction2,junction4,junction6,junction8,junction11,junction13,junction15,junction17,junction19 junction;
```

## MethodDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["*"])
junction2((+))
node3["PropertyName"]
junction4((+))
node5(["?"])
node6(["!"])
junction7((+))
node8["TypeParameters"]
junction9((+))
node10["Parameters"]
junction11((+))
node12["ReturnType"]
node13["FunctionBodyOrSemicolon"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction2 --> node6
node6 --> junction4
junction4 -->|skip| junction7
junction4 --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 -->|skip| junction11
junction9 --> node12
node12 --> junction11
junction11 --> node13
node13 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node6 terminal;
class node3,node8,node10,node12,node13 production;
class junction0,junction2,junction4,junction7,junction9,junction11 junction;
```

## PropertyDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["PropertyName"]
junction2((+))
node3(["?"])
node4(["!"])
junction5((+))
node6["TypeAnnotation"]
junction7((+))
junction8((+))
node9(["="])
node10["AssignmentExpression"]
node11["StatementEnd"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction0 --> node4
node4 --> junction2
junction2 -->|skip| junction5
junction2 --> node6
node6 --> junction5
junction5 -->|skip| junction7
junction5 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 --> node11
node11 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3,node4,node9 terminal;
class node1,node6,node10,node11 production;
class junction0,junction2,junction5,junction7,junction8 junction;
```

## InterfaceDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["interface"])
junction2((+))
node3["BindingIdentifier"]
junction4((+))
node5["TypeParameters"]
junction6((+))
junction7((+))
node8(["extends"])
junction9((+))
node10["TypeReference"]
junction11((+))
junction12((+))
junction13((+))
node14([","])
node15["TypeReference"]
node16["ObjectType"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 -->|skip| junction6
junction4 --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 -->|zero| junction6
junction9 --> junction11
junction11 --> node14
node14 --> junction13
junction13 --> node15
node15 --> junction12
junction12 -->|repeat| junction11
junction12 --> junction6
junction6 --> node16
node16 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node8,node14 terminal;
class node3,node5,node10,node15,node16 production;
class junction0,junction2,junction4,junction6,junction7,junction9,junction11,junction12,junction13 junction;
```

## TypeAliasDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["type"])
junction2((+))
node3["BindingIdentifier"]
junction4((+))
node5["TypeParameters"]
junction6((+))
node7(["="])
junction8((+))
node9["Type"]
node10["StatementEnd"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node7 terminal;
class node3,node5,node9,node10 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## EnumDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["const"])
junction2((+))
node3(["enum"])
junction4((+))
node5["BindingIdentifier"]
junction6((+))
node7(["{"])
junction8((+))
junction9((+))
node10["EnumMember"]
junction11((+))
junction12((+))
junction13((+))
junction14((+))
node15([","])
node16["EnumMember"]
node17([","])
node18(["}"])
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 -->|skip| junction8
junction6 --> node10
node10 --> junction9
junction9 -->|zero| junction11
junction9 --> junction12
junction12 --> node15
node15 --> junction14
junction14 --> node16
node16 --> junction13
junction13 -->|repeat| junction12
junction13 --> junction11
junction11 -->|skip| junction8
junction11 --> node17
node17 --> junction8
junction8 --> node18
node18 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node7,node15,node17,node18 terminal;
class node5,node10,node16 production;
class junction0,junction2,junction4,junction6,junction8,junction9,junction11,junction12,junction13,junction14 junction;
```

## EnumMember

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["PropertyName"]
junction2((+))
node3(["="])
node4["AssignmentExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3 terminal;
class node1,node4 production;
class junction0,junction2 junction;
```

## ModuleDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["namespace"])
node2(["module"])
junction3((+))
node4["StringLiteral"]
node5["EntityName"]
node6["ModuleBlock"]
node7([";"])
junction8((+))
node9(["global"])
node10["ModuleBlock"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node4
node4 --> junction3
junction0 --> node5
node5 --> junction3
junction3 --> node6
node6 --> endNode
junction3 --> node7
node7 --> endNode
startNode --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node7,node9 terminal;
class node4,node5,node6,node10 production;
class junction0,junction3,junction8 junction;
```

## ModuleBlock

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
junction4((+))
node5["Statement"]
node6(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|zero| junction2
junction0 --> junction3
junction3 --> node5
node5 --> junction4
junction4 -->|repeat| junction3
junction4 --> junction2
junction2 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6 terminal;
class node5 production;
class junction0,junction2,junction3,junction4 junction;
```

## ImportDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["import"])
node2["ImportEqualsDeclaration"]
junction3((+))
node4["ImportPhase"]
junction5((+))
node6["ImportClause"]
junction7((+))
node8(["from"])
junction9((+))
node10["ModuleSpecifier"]
junction11((+))
node12["ImportAttributes"]
node13["StatementEnd"]
junction14((+))
node15["ModuleSpecifier"]
junction16((+))
node17["ImportAttributes"]
node18["StatementEnd"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
junction0 -->|skip| junction3
junction0 --> node4
node4 --> junction3
junction3 --> node6
node6 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 -->|skip| junction11
junction9 --> node12
node12 --> junction11
junction11 --> node13
node13 --> endNode
junction0 --> node15
node15 --> junction14
junction14 -->|skip| junction16
junction14 --> node17
node17 --> junction16
junction16 --> node18
node18 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node8 terminal;
class node2,node4,node6,node10,node12,node13,node15,node17,node18 production;
class junction0,junction3,junction5,junction7,junction9,junction11,junction14,junction16 junction;
```

## ImportPhase

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["type"])
node1(["defer"])
node2(["source"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2 terminal;
```

## ImportEqualsDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["type"])
junction2((+))
node3["BindingIdentifier"]
junction4((+))
node5(["="])
junction6((+))
node7["EntityName"]
junction8((+))
node9(["require"])
junction10((+))
node11(["("])
junction12((+))
node13["ModuleSpecifier"]
node14([")"])
node15["StatementEnd"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction4 --> node9
node9 --> junction8
junction8 --> node11
node11 --> junction10
junction10 --> node13
node13 --> junction12
junction12 --> node14
node14 --> junction6
junction6 --> node15
node15 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node9,node11,node14 terminal;
class node3,node7,node13,node15 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12 junction;
```

## ImportClause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["Identifier"]
junction2((+))
node3([","])
node4["NamespaceImport"]
node5["NamedImports"]
node6["NamespaceImport"]
node7["NamedImports"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
junction2 --> node5
node5 --> endNode
startNode --> node6
node6 --> endNode
startNode --> node7
node7 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3 terminal;
class node1,node4,node5,node6,node7 production;
class junction0,junction2 junction;
```

## NamespaceImport

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["*"])
junction2((+))
node3(["as"])
node4["Identifier"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3 terminal;
class node4 production;
class junction0,junction2 junction;
```

## NamedImports

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["ImportSpecifier"]
junction5((+))
junction6((+))
junction7((+))
junction8((+))
node9([","])
node10["ImportSpecifier"]
node11([","])
node12(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction5
junction3 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 -->|repeat| junction6
junction7 --> junction5
junction5 -->|skip| junction2
junction5 --> node11
node11 --> junction2
junction2 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node9,node11,node12 terminal;
class node4,node10 production;
class junction0,junction2,junction3,junction5,junction6,junction7,junction8 junction;
```

## ImportSpecifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["type"])
junction2((+))
node3["ModuleExportName"]
junction4((+))
node5(["as"])
node6["Identifier"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| endNode
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5 terminal;
class node3,node6 production;
class junction0,junction2,junction4 junction;
```

## ExportDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["export"])
junction2((+))
node3(["default"])
junction4((+))
node5["AssignmentExpression"]
node6["StatementEnd"]
node7["FunctionDeclaration"]
node8["ClassDeclaration"]
junction9((+))
node10(["="])
junction11((+))
node12["AssignmentExpression"]
node13["StatementEnd"]
junction14((+))
node15(["as"])
junction16((+))
node17(["namespace"])
junction18((+))
node19["Identifier"]
node20["StatementEnd"]
junction21((+))
node22(["type"])
junction23((+))
junction24((+))
node25(["*"])
junction26((+))
junction27((+))
node28(["as"])
node29["ModuleExportName"]
junction30((+))
node31(["from"])
node32["ModuleSpecifier"]
junction33((+))
node34["NamedExports"]
junction35((+))
node36(["from"])
node37["ModuleSpecifier"]
junction38((+))
node39["ImportAttributes"]
node40["StatementEnd"]
junction41((+))
node42["DecoratorList"]
junction43((+))
node44["ModifierList"]
node45["VariableStatement"]
node46["FunctionDeclaration"]
node47["ClassDeclaration"]
node48["InterfaceDeclaration"]
node49["TypeAliasDeclaration"]
node50["EnumDeclaration"]
node51["ModuleDeclaration"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
junction2 --> node7
node7 --> endNode
junction2 --> node8
node8 --> endNode
junction0 --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 --> node13
node13 --> endNode
junction0 --> node15
node15 --> junction14
junction14 --> node17
node17 --> junction16
junction16 --> node19
node19 --> junction18
junction18 --> node20
node20 --> endNode
junction0 -->|skip| junction21
junction0 --> node22
node22 --> junction21
junction21 --> node25
node25 --> junction24
junction24 -->|skip| junction26
junction24 --> node28
node28 --> junction27
junction27 --> node29
node29 --> junction26
junction26 --> node31
node31 --> junction30
junction30 --> node32
node32 --> junction23
junction21 --> node34
node34 --> junction33
junction33 -->|skip| junction23
junction33 --> node36
node36 --> junction35
junction35 --> node37
node37 --> junction23
junction23 -->|skip| junction38
junction23 --> node39
node39 --> junction38
junction38 --> node40
node40 --> endNode
junction0 -->|skip| junction41
junction0 --> node42
node42 --> junction41
junction41 -->|skip| junction43
junction41 --> node44
node44 --> junction43
junction43 --> node45
node45 --> endNode
junction43 --> node46
node46 --> endNode
junction43 --> node47
node47 --> endNode
junction43 --> node48
node48 --> endNode
junction43 --> node49
node49 --> endNode
junction43 --> node50
node50 --> endNode
junction43 --> node51
node51 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node10,node15,node17,node22,node25,node28,node31,node36 terminal;
class node5,node6,node7,node8,node12,node13,node19,node20,node29,node32,node34,node37,node39,node40,node42,node44,node45,node46,node47,node48,node49,node50,node51 production;
class junction0,junction2,junction4,junction9,junction11,junction14,junction16,junction18,junction21,junction23,junction24,junction26,junction27,junction30,junction33,junction35,junction38,junction41,junction43 junction;
```

## NamedExports

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["ExportSpecifier"]
junction5((+))
junction6((+))
junction7((+))
junction8((+))
node9([","])
node10["ExportSpecifier"]
node11([","])
node12(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction5
junction3 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 -->|repeat| junction6
junction7 --> junction5
junction5 -->|skip| junction2
junction5 --> node11
node11 --> junction2
junction2 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node9,node11,node12 terminal;
class node4,node10 production;
class junction0,junction2,junction3,junction5,junction6,junction7,junction8 junction;
```

## ExportSpecifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["type"])
junction2((+))
node3["ModuleExportName"]
junction4((+))
node5(["as"])
node6["ModuleExportName"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| endNode
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5 terminal;
class node3,node6 production;
class junction0,junction2,junction4 junction;
```

## ModuleExportName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["IdentifierName"]
node1["StringLiteral"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 production;
```

## ModuleSpecifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["StringLiteral"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 production;
```

## ImportAttributes

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["with"])
node2(["assert"])
node3["ImportAttributesBody"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node3
node3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2 terminal;
class node3 production;
class junction0 junction;
```

## ImportAttributesBody

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["ImportAttribute"]
junction5((+))
junction6((+))
junction7((+))
junction8((+))
node9([","])
node10["ImportAttribute"]
node11([","])
node12(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction5
junction3 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 -->|repeat| junction6
junction7 --> junction5
junction5 -->|skip| junction2
junction5 --> node11
node11 --> junction2
junction2 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node9,node11,node12 terminal;
class node4,node10 production;
class junction0,junction2,junction3,junction5,junction6,junction7,junction8 junction;
```

## ImportAttribute

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["IdentifierName"]
node2["StringLiteral"]
junction3((+))
node4([":"])
node5["AssignmentExpression"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node4
node4 --> junction3
junction3 --> node5
node5 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node4 terminal;
class node1,node2,node5 production;
class junction0,junction3 junction;
```

## TypeParameters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["<"])
junction2((+))
node3["TypeParameter"]
junction4((+))
junction5((+))
junction6((+))
junction7((+))
node8([","])
node9["TypeParameter"]
junction10((+))
node11([","])
node12([">"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|zero| junction4
junction2 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction6
junction6 -->|repeat| junction5
junction6 --> junction4
junction4 -->|skip| junction10
junction4 --> node11
node11 --> junction10
junction10 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node8,node11,node12 terminal;
class node3,node9 production;
class junction0,junction2,junction4,junction5,junction6,junction7,junction10 junction;
```

## TypeParameter

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["const"])
junction2((+))
node3(["in"])
node4(["out"])
junction5((+))
node6(["in"])
node7(["out"])
junction8((+))
node9["Identifier"]
junction10((+))
node11["Constraint"]
junction12((+))
node13(["="])
node14["Type"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction0 --> node4
node4 --> junction2
junction0 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction2
junction2 --> node9
node9 --> junction8
junction8 -->|skip| junction10
junction8 --> node11
node11 --> junction10
junction10 -->|skip| endNode
junction10 --> node13
node13 --> junction12
junction12 --> node14
node14 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node4,node6,node7,node13 terminal;
class node9,node11,node14 production;
class junction0,junction2,junction5,junction8,junction10,junction12 junction;
```

## Constraint

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["extends"])
node2["Type"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node2 production;
class junction0 junction;
```

## TypeArguments

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["<"])
junction2((+))
node3["Type"]
junction4((+))
junction5((+))
junction6((+))
junction7((+))
node8([","])
node9["Type"]
junction10((+))
node11([","])
node12([">"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|zero| junction4
junction2 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction6
junction6 -->|repeat| junction5
junction6 --> junction4
junction4 -->|skip| junction10
junction4 --> node11
node11 --> junction10
junction10 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node8,node11,node12 terminal;
class node3,node9 production;
class junction0,junction2,junction4,junction5,junction6,junction7,junction10 junction;
```

## Parameters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
junction3((+))
node4["Parameter"]
junction5((+))
junction6((+))
junction7((+))
junction8((+))
node9([","])
node10["Parameter"]
node11([","])
node12([")"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction5
junction3 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 -->|repeat| junction6
junction7 --> junction5
junction5 -->|skip| junction2
junction5 --> node11
node11 --> junction2
junction2 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node9,node11,node12 terminal;
class node4,node10 production;
class junction0,junction2,junction3,junction5,junction6,junction7,junction8 junction;
```

## Parameter

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["DecoratorList"]
junction2((+))
node3["ParameterModifierList"]
junction4((+))
node5(["..."])
junction6((+))
node7["BindingIdentifier"]
node8(["this"])
node9["BindingPattern"]
junction10((+))
node11(["?"])
junction12((+))
node13["TypeAnnotation"]
junction14((+))
node15(["="])
node16["AssignmentExpression"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction4 --> node8
node8 --> junction6
junction4 --> node9
node9 --> junction6
junction6 -->|skip| junction10
junction6 --> node11
node11 --> junction10
junction10 -->|skip| junction12
junction10 --> node13
node13 --> junction12
junction12 -->|skip| endNode
junction12 --> node15
node15 --> junction14
junction14 --> node16
node16 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5,node8,node11,node15 terminal;
class node1,node3,node7,node9,node13,node16 production;
class junction0,junction2,junction4,junction6,junction10,junction12,junction14 junction;
```

## ParameterModifierList

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["ParameterModifier"]
junction2((+))
junction3((+))
node4["ParameterModifier"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node4
node4 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4 production;
class junction0,junction2,junction3 junction;
```

## ParameterModifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["override"])
node1(["private"])
node2(["protected"])
node3(["public"])
node4(["readonly"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4 terminal;
```

## TypeAnnotation

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1([":"])
node2["Type"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node2 production;
class junction0 junction;
```

## ReturnType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1([":"])
node2["TypeOrTypePredicate"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node2 production;
class junction0 junction;
```

## TypeOrTypePredicate

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Type"]
node1["TypePredicate"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 production;
```

## TypePredicate

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["asserts"])
junction2((+))
node3["Identifier"]
node4(["this"])
junction5((+))
node6(["is"])
node7["Type"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction0 --> node4
node4 --> junction2
junction2 -->|skip| endNode
junction2 --> node6
node6 --> junction5
junction5 --> node7
node7 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4,node6 terminal;
class node3,node7 production;
class junction0,junction2,junction5 junction;
```

## Type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["FunctionOrConstructorType"]
node1["ConditionalType"]
node2["MappedType"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2 production;
```

## ConditionalType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["UnionType"]
junction2((+))
node3(["extends"])
junction4((+))
node5["Type"]
junction6((+))
node7(["?"])
junction8((+))
node9["Type"]
junction10((+))
node11([":"])
node12["Type"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node11
node11 --> junction10
junction10 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3,node7,node11 terminal;
class node1,node5,node9,node12 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## UnionType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["IntersectionType"]
junction2((+))
junction3((+))
junction4((+))
node5(["|"])
node6["IntersectionType"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5 terminal;
class node1,node6 production;
class junction0,junction2,junction3,junction4 junction;
```

## IntersectionType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["TypeOperatorOrPostfixType"]
junction2((+))
junction3((+))
junction4((+))
node5(["&"])
node6["TypeOperatorOrPostfixType"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5 terminal;
class node1,node6 production;
class junction0,junction2,junction3,junction4 junction;
```

## TypeOperatorOrPostfixType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["keyof"])
node2(["unique"])
node3(["readonly"])
node4["TypeOperatorOrPostfixType"]
junction5((+))
node6(["infer"])
node7["TypeParameter"]
node8["PostfixType"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
startNode --> node3
node3 --> junction0
junction0 --> node4
node4 --> endNode
startNode --> node6
node6 --> junction5
junction5 --> node7
node7 --> endNode
startNode --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node3,node6 terminal;
class node4,node7,node8 production;
class junction0,junction5 junction;
```

## PostfixType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["NonArrayType"]
junction2((+))
junction3((+))
junction4((+))
node5["NoLineTerminator"]
node6["PostfixTypeSuffix"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node6 production;
class junction0,junction2,junction3,junction4 junction;
```

## PostfixTypeSuffix

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["[]"])
junction1((+))
node2(["["])
junction3((+))
node4["Type"]
node5(["]"])
node6(["!"])
node7(["?"])
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction3 --> node5
node5 --> endNode
startNode --> node6
node6 --> endNode
startNode --> node7
node7 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node2,node5,node6,node7 terminal;
class node4 production;
class junction1,junction3 junction;
```

## NonArrayType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["KeywordType"]
node1["LiteralType"]
node2["TypeReference"]
node3["TypeQuery"]
node4["ImportType"]
node5["ObjectType"]
node6["TupleType"]
node7["ParenthesizedType"]
node8["TemplateLiteralType"]
node9(["this"])
node10["TypePredicate"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
startNode --> node5
node5 --> endNode
startNode --> node6
node6 --> endNode
startNode --> node7
node7 --> endNode
startNode --> node8
node8 --> endNode
startNode --> node9
node9 --> endNode
startNode --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node9 terminal;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node10 production;
```

## KeywordType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["any"])
node1(["unknown"])
node2(["string"])
node3(["number"])
node4(["bigint"])
node5(["symbol"])
node6(["boolean"])
node7(["undefined"])
node8(["never"])
node9(["object"])
node10(["void"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
startNode --> node5
node5 --> endNode
startNode --> node6
node6 --> endNode
startNode --> node7
node7 --> endNode
startNode --> node8
node8 --> endNode
startNode --> node9
node9 --> endNode
startNode --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10 terminal;
```

## LiteralType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["StringLiteral"]
node1["NumericLiteral"]
node2["BigIntLiteral"]
node3["NoSubstitutionTemplate"]
node4(["true"])
node5(["false"])
node6(["null"])
junction7((+))
node8(["-"])
node9["NumericLiteral"]
node10["BigIntLiteral"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
startNode --> node5
node5 --> endNode
startNode --> node6
node6 --> endNode
startNode --> node8
node8 --> junction7
junction7 --> node9
node9 --> endNode
junction7 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node4,node5,node6,node8 terminal;
class node0,node1,node2,node3,node9,node10 production;
class junction7 junction;
```

## TypeReference

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["EntityName"]
node2["TypeArguments"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2 production;
class junction0 junction;
```

## TypeQuery

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["typeof"])
junction2((+))
node3["EntityName"]
node4["TypeArguments"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| endNode
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node3,node4 production;
class junction0,junction2 junction;
```

## ImportType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["typeof"])
junction2((+))
node3(["import"])
junction4((+))
node5(["("])
junction6((+))
node7["Type"]
junction8((+))
junction9((+))
node10([","])
junction11((+))
node12(["{"])
junction13((+))
node14(["with"])
node15(["assert"])
junction16((+))
node17([":"])
junction18((+))
node19["ImportAttributesBody"]
node20(["}"])
junction21((+))
node22([")"])
junction23((+))
junction24((+))
node25(["."])
node26["EntityName"]
node27["TypeArguments"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 -->|skip| junction8
junction6 --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 --> node14
node14 --> junction13
junction11 --> node15
node15 --> junction13
junction13 --> node17
node17 --> junction16
junction16 --> node19
node19 --> junction18
junction18 --> node20
node20 --> junction8
junction8 --> node22
node22 --> junction21
junction21 -->|skip| junction23
junction21 --> node25
node25 --> junction24
junction24 --> node26
node26 --> junction23
junction23 -->|skip| endNode
junction23 --> node27
node27 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node5,node10,node12,node14,node15,node17,node20,node22,node25 terminal;
class node7,node19,node26,node27 production;
class junction0,junction2,junction4,junction6,junction8,junction9,junction11,junction13,junction16,junction18,junction21,junction23,junction24 junction;
```

## ObjectType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
junction4((+))
node5["TypeMember"]
node6(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|zero| junction2
junction0 --> junction3
junction3 --> node5
node5 --> junction4
junction4 -->|repeat| junction3
junction4 --> junction2
junction2 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6 terminal;
class node5 production;
class junction0,junction2,junction3,junction4 junction;
```

## MappedType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
node3(["readonly"])
junction4((+))
node5(["+"])
node6(["readonly"])
junction7((+))
node8(["-"])
node9(["readonly"])
junction10((+))
node11(["["])
junction12((+))
node13["Identifier"]
junction14((+))
node15(["in"])
junction16((+))
node17["Type"]
junction18((+))
junction19((+))
node20(["as"])
node21["Type"]
junction22((+))
node23(["]"])
junction24((+))
node25(["?"])
junction26((+))
node27(["+"])
node28(["?"])
junction29((+))
node30(["-"])
node31(["?"])
junction32((+))
node33["TypeAnnotation"]
junction34((+))
node35([";"])
node36([","])
node37(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction0 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction2
junction0 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction2
junction2 --> node11
node11 --> junction10
junction10 --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 --> node17
node17 --> junction16
junction16 -->|skip| junction18
junction16 --> node20
node20 --> junction19
junction19 --> node21
node21 --> junction18
junction18 --> node23
node23 --> junction22
junction22 -->|skip| junction24
junction22 --> node25
node25 --> junction24
junction22 --> node27
node27 --> junction26
junction26 --> node28
node28 --> junction24
junction22 --> node30
node30 --> junction29
junction29 --> node31
node31 --> junction24
junction24 -->|skip| junction32
junction24 --> node33
node33 --> junction32
junction32 -->|skip| junction34
junction32 --> node35
node35 --> junction34
junction32 --> node36
node36 --> junction34
junction34 --> node37
node37 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node5,node6,node8,node9,node11,node15,node20,node23,node25,node27,node28,node30,node31,node35,node36,node37 terminal;
class node13,node17,node21,node33 production;
class junction0,junction2,junction4,junction7,junction10,junction12,junction14,junction16,junction18,junction19,junction22,junction24,junction26,junction29,junction32,junction34 junction;
```

## TypeMember

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["CallSignature"]
node1["ConstructSignature"]
node2["IndexSignature"]
node3["MethodSignature"]
node4["PropertySignature"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4 production;
```

## CallSignature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["TypeParameters"]
junction2((+))
node3["Parameters"]
junction4((+))
node5["ReturnType"]
node6["TypeMemberEnd"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node5,node6 production;
class junction0,junction2,junction4 junction;
```

## ConstructSignature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["abstract"])
junction2((+))
node3(["new"])
junction4((+))
node5["TypeParameters"]
junction6((+))
node7["Parameters"]
junction8((+))
node9["ReturnType"]
node10["TypeMemberEnd"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 -->|skip| junction8
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3 terminal;
class node5,node7,node9,node10 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## IndexSignature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["ParameterModifierList"]
junction2((+))
node3(["["])
junction4((+))
node5["Parameter"]
junction6((+))
node7(["]"])
junction8((+))
node9["TypeAnnotation"]
node10["TypeMemberEnd"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 -->|skip| junction8
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3,node7 terminal;
class node1,node5,node9,node10 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## MethodSignature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["PropertyName"]
junction2((+))
node3(["?"])
junction4((+))
node5["TypeParameters"]
junction6((+))
node7["Parameters"]
junction8((+))
node9["ReturnType"]
node10["TypeMemberEnd"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 -->|skip| junction8
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3 terminal;
class node1,node5,node7,node9,node10 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## PropertySignature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["PropertyName"]
junction2((+))
node3(["?"])
junction4((+))
node5["TypeAnnotation"]
node6["TypeMemberEnd"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3 terminal;
class node1,node5,node6 production;
class junction0,junction2,junction4 junction;
```

## TypeMemberEnd

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([";"])
node1([","])
node2["line terminator or closing brace"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 terminal;
class node2 pseudo;
```

## TupleType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
junction3((+))
node4["TupleElement"]
junction5((+))
junction6((+))
junction7((+))
junction8((+))
node9([","])
node10["TupleElement"]
node11([","])
node12(["]"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction5
junction3 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 -->|repeat| junction6
junction7 --> junction5
junction5 -->|skip| junction2
junction5 --> node11
node11 --> junction2
junction2 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node9,node11,node12 terminal;
class node4,node10 production;
class junction0,junction2,junction3,junction5,junction6,junction7,junction8 junction;
```

## TupleElement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
junction2((+))
junction3((+))
node4["Identifier"]
junction5((+))
node6(["?"])
node7([":"])
junction8((+))
node9["Type"]
node10(["?"])
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction5
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction2
junction2 --> node9
node9 --> junction8
junction8 -->|skip| endNode
junction8 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6,node7,node10 terminal;
class node4,node9 production;
class junction0,junction2,junction3,junction5,junction8 junction;
```

## ParenthesizedType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
node3["Type"]
node4([")"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## FunctionOrConstructorType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["TypeParameters"]
junction2((+))
node3["Parameters"]
junction4((+))
node5(["=>"])
node6["TypeOrTypePredicate"]
junction7((+))
node8(["abstract"])
junction9((+))
node10(["new"])
junction11((+))
node12["TypeParameters"]
junction13((+))
node14["Parameters"]
junction15((+))
node16(["=>"])
node17["TypeOrTypePredicate"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
startNode -->|skip| junction7
startNode --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 -->|skip| junction11
junction9 --> node12
node12 --> junction11
junction11 --> node14
node14 --> junction13
junction13 --> node16
node16 --> junction15
junction15 --> node17
node17 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5,node8,node10,node16 terminal;
class node1,node3,node6,node12,node14,node17 production;
class junction0,junction2,junction4,junction7,junction9,junction11,junction13,junction15 junction;
```

## TemplateLiteralType

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["TemplateHead"]
junction2((+))
junction3((+))
junction4((+))
junction5((+))
node6["Type"]
node7["TemplateMiddle"]
junction8((+))
node9["Type"]
node10["TemplateTail"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| junction2
junction0 --> junction3
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction4
junction4 -->|repeat| junction3
junction4 --> junction2
junction2 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6,node7,node9,node10 production;
class junction0,junction2,junction3,junction4,junction5,junction8 junction;
```

## JSDocType

[Source production](./Experimental.ebnf)

```text
Entry production for type annotations inside JSDoc comments, such as
the type in @param {string} name; parsed by parseJSDocTypeExpression.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
junction2((+))
node3["Type"]
node4(["*"])
junction5((+))
node6(["?"])
node7["Type"]
junction8((+))
node9(["!"])
node10["Type"]
node11(["="])
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction0 --> node4
node4 --> junction2
junction0 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction2
junction0 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction2
junction2 -->|skip| endNode
junction2 --> node11
node11 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4,node6,node9,node11 terminal;
class node3,node7,node10 production;
class junction0,junction2,junction5,junction8 junction;
```

## Expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["AssignmentExpression"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["AssignmentExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5 terminal;
class node1,node6 production;
class junction0,junction2,junction3,junction4 junction;
```

## AssignmentExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["ArrowFunction"]
node1["YieldExpression"]
node2["Assignment"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2 production;
```

## Assignment

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["ConditionalExpression"]
junction2((+))
node3["AssignmentOperator"]
node4["AssignmentExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node4 production;
class junction0,junction2 junction;
```

## ConditionalExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["BinaryExpression"]
junction2((+))
node3(["?"])
junction4((+))
node5["AssignmentExpression"]
junction6((+))
node7([":"])
node8["AssignmentExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3,node7 terminal;
class node1,node5,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## BinaryExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["ShortCircuitExpression"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 production;
```

## ShortCircuitExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["LogicalAndExpression"]
junction2((+))
junction3((+))
junction4((+))
node5(["||"])
node6(["??"])
node7["LogicalAndExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction2 --> node6
node6 --> junction4
junction4 --> node7
node7 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5,node6 terminal;
class node1,node7 production;
class junction0,junction2,junction3,junction4 junction;
```

## LogicalAndExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["BitwiseOrExpression"]
junction2((+))
junction3((+))
junction4((+))
node5(["&&"])
node6["BitwiseOrExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5 terminal;
class node1,node6 production;
class junction0,junction2,junction3,junction4 junction;
```

## BitwiseOrExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["BitwiseXorExpression"]
junction2((+))
junction3((+))
junction4((+))
node5(["|"])
node6["BitwiseXorExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5 terminal;
class node1,node6 production;
class junction0,junction2,junction3,junction4 junction;
```

## BitwiseXorExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["BitwiseAndExpression"]
junction2((+))
junction3((+))
junction4((+))
node5(["^"])
node6["BitwiseAndExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5 terminal;
class node1,node6 production;
class junction0,junction2,junction3,junction4 junction;
```

## BitwiseAndExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["EqualityExpression"]
junction2((+))
junction3((+))
junction4((+))
node5(["&"])
node6["EqualityExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5 terminal;
class node1,node6 production;
class junction0,junction2,junction3,junction4 junction;
```

## EqualityExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["RelationalExpression"]
junction2((+))
junction3((+))
junction4((+))
node5(["=="])
node6(["!="])
node7(["==="])
node8(["!=="])
node9["RelationalExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction2 --> node6
node6 --> junction4
junction2 --> node7
node7 --> junction4
junction2 --> node8
node8 --> junction4
junction4 --> node9
node9 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5,node6,node7,node8 terminal;
class node1,node9 production;
class junction0,junction2,junction3,junction4 junction;
```

## RelationalExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["ShiftExpression"]
junction2((+))
junction3((+))
junction4((+))
node5["RelationalOperator"]
node6["ShiftExpression"]
junction7((+))
node8["TypeAssertionOperator"]
node9["Type"]
node10(["const"])
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction2 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction3
junction7 --> node10
node10 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node10 terminal;
class node1,node5,node6,node8,node9 production;
class junction0,junction2,junction3,junction4,junction7 junction;
```

## RelationalOperator

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["<"])
node1([">"])
node2(["<="])
node3([">="])
node4(["in"])
node5(["instanceof"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
startNode --> node5
node5 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5 terminal;
```

## TypeAssertionOperator

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["as"])
node1(["satisfies"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 terminal;
```

## ShiftExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["AdditiveExpression"]
junction2((+))
junction3((+))
junction4((+))
node5(["<<"])
node6([">>"])
node7([">>>"])
node8["AdditiveExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction2 --> node6
node6 --> junction4
junction2 --> node7
node7 --> junction4
junction4 --> node8
node8 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5,node6,node7 terminal;
class node1,node8 production;
class junction0,junction2,junction3,junction4 junction;
```

## AdditiveExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["MultiplicativeExpression"]
junction2((+))
junction3((+))
junction4((+))
node5(["+"])
node6(["-"])
node7["MultiplicativeExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction2 --> node6
node6 --> junction4
junction4 --> node7
node7 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5,node6 terminal;
class node1,node7 production;
class junction0,junction2,junction3,junction4 junction;
```

## MultiplicativeExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["UnaryExpression"]
junction2((+))
junction3((+))
junction4((+))
node5(["*"])
node6(["/"])
node7(["%"])
node8["UnaryExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction2 --> node6
node6 --> junction4
junction2 --> node7
node7 --> junction4
junction4 --> node8
node8 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5,node6,node7 terminal;
class node1,node8 production;
class junction0,junction2,junction3,junction4 junction;
```

## AssignmentOperator

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["="])
node1(["*="])
node2(["/="])
node3(["%="])
node4(["+="])
node5(["-="])
node6(["<<="])
node7([">>="])
node8([">>>="])
node9(["&="])
node10(["^="])
node11(["|="])
node12(["**="])
node13(["&&="])
node14(["||="])
node15(["??="])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
startNode --> node5
node5 --> endNode
startNode --> node6
node6 --> endNode
startNode --> node7
node7 --> endNode
startNode --> node8
node8 --> endNode
startNode --> node9
node9 --> endNode
startNode --> node10
node10 --> endNode
startNode --> node11
node11 --> endNode
startNode --> node12
node12 --> endNode
startNode --> node13
node13 --> endNode
startNode --> node14
node14 --> endNode
startNode --> node15
node15 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12,node13,node14,node15 terminal;
```

## ExponentiationExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["UpdateExpression"]
junction2((+))
node3(["**"])
node4["UnaryExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3 terminal;
class node1,node4 production;
class junction0,junction2 junction;
```

## UnaryExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["ExponentiationExpression"]
junction1((+))
node2(["delete"])
node3(["void"])
node4(["typeof"])
node5(["+"])
node6(["-"])
node7(["~"])
node8(["!"])
node9(["++"])
node10(["--"])
node11(["await"])
node12["UnaryExpression"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
startNode --> node3
node3 --> junction1
startNode --> node4
node4 --> junction1
startNode --> node5
node5 --> junction1
startNode --> node6
node6 --> junction1
startNode --> node7
node7 --> junction1
startNode --> node8
node8 --> junction1
startNode --> node9
node9 --> junction1
startNode --> node10
node10 --> junction1
startNode --> node11
node11 --> junction1
junction1 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node3,node4,node5,node6,node7,node8,node9,node10,node11 terminal;
class node0,node12 production;
class junction1 junction;
```

## UpdateExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["++"])
node2(["--"])
node3["LeftHandSideExpression"]
junction4((+))
node5["LeftHandSideExpression"]
junction6((+))
node7["NoLineTerminator"]
node8(["++"])
node9(["--"])
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node3
node3 --> endNode
startNode --> node5
node5 --> junction4
junction4 -->|skip| endNode
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> endNode
junction6 --> node9
node9 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node8,node9 terminal;
class node3,node5,node7 production;
class junction0,junction4,junction6 junction;
```

## YieldExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["yield"])
junction2((+))
node3["NoLineTerminator"]
junction4((+))
node5(["*"])
node6["AssignmentExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5 terminal;
class node3,node6 production;
class junction0,junction2,junction4 junction;
```

## ArrowFunction

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2(["async"])
node3["NoLineTerminator"]
junction4((+))
node5["TypeParameters"]
junction6((+))
node7["BindingIdentifier"]
node8["Parameters"]
junction9((+))
node10["ReturnType"]
junction11((+))
node12(["=>"])
node13["ConciseBody"]
startNode -->|skip| junction0
startNode --> node2
node2 --> junction1
junction1 --> node3
node3 --> junction0
junction0 -->|skip| junction4
junction0 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction4 --> node8
node8 --> junction6
junction6 -->|skip| junction9
junction6 --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 --> node13
node13 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node12 terminal;
class node3,node5,node7,node8,node10,node13 production;
class junction0,junction1,junction4,junction6,junction9,junction11 junction;
```

## ConciseBody

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["FunctionBody"]
node1["AssignmentExpression"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 production;
```

## LeftHandSideExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2(["new"])
junction3((+))
node4["MemberExpression"]
junction5((+))
node6["TypeArguments"]
node7["Arguments"]
junction8((+))
node9(["super"])
node10["Arguments"]
node11["PropertyAccess"]
junction12((+))
node13(["import"])
junction14((+))
node15(["("])
junction16((+))
node17["AssignmentExpression"]
node18([")"])
node19["MetaProperty"]
junction20((+))
node21(["<"])
junction22((+))
node23["Type"]
junction24((+))
node25([">"])
node26["UnaryExpression"]
node27["PrimaryExpression"]
junction28((+))
junction29((+))
node30["MemberSuffix"]
node31["CallSuffix"]
node32["TaggedTemplate"]
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction3 -->|skip| junction5
junction3 --> node6
node6 --> junction5
junction5 -->|skip| junction0
junction5 --> node7
node7 --> junction0
startNode --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction0
junction8 --> node11
node11 --> junction0
startNode --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 --> node17
node17 --> junction16
junction16 --> node18
node18 --> junction0
startNode --> node19
node19 --> junction0
startNode --> node21
node21 --> junction20
junction20 --> node23
node23 --> junction22
junction22 --> node25
node25 --> junction24
junction24 --> node26
node26 --> junction0
startNode --> node27
node27 --> junction0
junction0 -->|zero| endNode
junction0 --> junction28
junction28 --> node30
node30 --> junction29
junction28 --> node31
node31 --> junction29
junction28 --> node32
node32 --> junction29
junction29 -->|repeat| junction28
junction29 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node9,node13,node15,node18,node21,node25 terminal;
class node4,node6,node7,node10,node11,node17,node19,node23,node26,node27,node30,node31,node32 production;
class junction0,junction1,junction3,junction5,junction8,junction12,junction14,junction16,junction20,junction22,junction24,junction28,junction29 junction;
```

## MemberExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["PrimaryExpression"]
junction2((+))
junction3((+))
junction4((+))
node5["PropertyAccess"]
node6["ElementAccess"]
node7["NonNullSuffix"]
node8["TypeArguments"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| junction2
junction0 --> junction3
junction3 --> node5
node5 --> junction4
junction3 --> node6
node6 --> junction4
junction3 --> node7
node7 --> junction4
junction4 -->|repeat| junction3
junction4 --> junction2
junction2 -->|skip| endNode
junction2 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node6,node7,node8 production;
class junction0,junction2,junction3,junction4 junction;
```

## MemberSuffix

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["PropertyAccess"]
node1["ElementAccess"]
node2["NonNullSuffix"]
node3["TypeArguments"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3 production;
```

## CallSuffix

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["?."])
junction2((+))
node3["TypeArguments"]
node4["Arguments"]
node5["OptionalPropertyOrElement"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
startNode --> node5
node5 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node3,node4,node5 production;
class junction0,junction2 junction;
```

## PropertyAccess

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["."])
node2(["?."])
node3["IdentifierName"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node3
node3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2 terminal;
class node3 production;
class junction0 junction;
```

## ElementAccess

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["?."])
junction2((+))
node3(["["])
junction4((+))
node5["Expression"]
node6(["]"])
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node6 terminal;
class node5 production;
class junction0,junction2,junction4 junction;
```

## OptionalPropertyOrElement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["?."])
node2["IdentifierName"]
junction3((+))
node4(["["])
junction5((+))
node6["Expression"]
node7(["]"])
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
junction0 --> node4
node4 --> junction3
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4,node7 terminal;
class node2,node6 production;
class junction0,junction3,junction5 junction;
```

## NonNullSuffix

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["!"])
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 terminal;
```

## Arguments

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
junction3((+))
node4["Argument"]
junction5((+))
junction6((+))
junction7((+))
junction8((+))
node9([","])
node10["Argument"]
node11([","])
node12([")"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction5
junction3 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 -->|repeat| junction6
junction7 --> junction5
junction5 -->|skip| junction2
junction5 --> node11
node11 --> junction2
junction2 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node9,node11,node12 terminal;
class node4,node10 production;
class junction0,junction2,junction3,junction5,junction6,junction7,junction8 junction;
```

## Argument

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
node2["AssignmentExpression"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node2 production;
class junction0 junction;
```

## TaggedTemplate

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["?."])
junction2((+))
node3["TypeArguments"]
node4["TemplateLiteral"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node3,node4 production;
class junction0,junction2 junction;
```

## PrimaryExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["this"])
node1(["super"])
node2["IdentifierReference"]
node3["Literal"]
node4["ArrayLiteral"]
node5["ObjectLiteral"]
junction6((+))
node7(["("])
junction8((+))
node9["Expression"]
node10([")"])
node11["FunctionExpression"]
node12["ClassExpression"]
node13["DecoratedClassExpression"]
junction14((+))
node15(["new"])
junction16((+))
node17["MemberExpression"]
node18["Arguments"]
junction19((+))
node20(["import"])
junction21((+))
node22(["("])
junction23((+))
node24["AssignmentExpression"]
node25([")"])
node26["MetaProperty"]
node27["JsxElement"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
startNode --> node5
node5 --> endNode
startNode --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
startNode --> node11
node11 --> endNode
startNode --> node12
node12 --> endNode
startNode --> node13
node13 --> endNode
startNode --> node15
node15 --> junction14
junction14 --> node17
node17 --> junction16
junction16 -->|skip| endNode
junction16 --> node18
node18 --> endNode
startNode --> node20
node20 --> junction19
junction19 --> node22
node22 --> junction21
junction21 --> node24
node24 --> junction23
junction23 --> node25
node25 --> endNode
startNode --> node26
node26 --> endNode
startNode --> node27
node27 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node7,node10,node15,node20,node22,node25 terminal;
class node2,node3,node4,node5,node9,node11,node12,node13,node17,node18,node24,node26,node27 production;
class junction6,junction8,junction14,junction16,junction19,junction21,junction23 junction;
```

## ArrayLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
junction3((+))
junction4((+))
junction5((+))
node6["ArrayElement"]
node7([","])
junction8((+))
node9["ArrayElement"]
node10(["]"])
startNode --> node1
node1 --> junction0
junction0 -->|zero| junction2
junction0 --> junction3
junction3 -->|skip| junction5
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction4
junction4 -->|repeat| junction3
junction4 --> junction2
junction2 -->|skip| junction8
junction2 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node7,node10 terminal;
class node6,node9 production;
class junction0,junction2,junction3,junction4,junction5,junction8 junction;
```

## ArrayElement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
node2["AssignmentExpression"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node2 production;
class junction0 junction;
```

## ObjectLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["ObjectLiteralElement"]
junction5((+))
junction6((+))
junction7((+))
junction8((+))
node9([","])
node10["ObjectLiteralElement"]
node11([","])
node12(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction5
junction3 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 -->|repeat| junction6
junction7 --> junction5
junction5 -->|skip| junction2
junction5 --> node11
node11 --> junction2
junction2 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node9,node11,node12 terminal;
class node4,node10 production;
class junction0,junction2,junction3,junction5,junction6,junction7,junction8 junction;
```

## ObjectLiteralElement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["PropertyAssignment"]
node1["ShorthandProperty"]
node2["ObjectMethod"]
junction3((+))
node4(["..."])
node5["AssignmentExpression"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node4
node4 --> junction3
junction3 --> node5
node5 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node4 terminal;
class node0,node1,node2,node5 production;
class junction3 junction;
```

## ObjectMethod

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2(["async"])
node3["NoLineTerminator"]
junction4((+))
node5(["*"])
junction6((+))
node7["PropertyName"]
junction8((+))
node9["TypeParameters"]
junction10((+))
node11["Parameters"]
junction12((+))
node13["ReturnType"]
node14["FunctionBody"]
junction15((+))
node16(["get"])
junction17((+))
node18["PropertyName"]
junction19((+))
node20(["("])
junction21((+))
node22([")"])
junction23((+))
node24["ReturnType"]
node25["FunctionBody"]
junction26((+))
node27(["set"])
junction28((+))
node29["PropertyName"]
junction30((+))
node31(["("])
junction32((+))
node33["Parameter"]
junction34((+))
node35([")"])
node36["FunctionBody"]
startNode -->|skip| junction0
startNode --> node2
node2 --> junction1
junction1 --> node3
node3 --> junction0
junction0 -->|skip| junction4
junction0 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 -->|skip| junction8
junction6 --> node9
node9 --> junction8
junction8 --> node11
node11 --> junction10
junction10 -->|skip| junction12
junction10 --> node13
node13 --> junction12
junction12 --> node14
node14 --> endNode
startNode --> node16
node16 --> junction15
junction15 --> node18
node18 --> junction17
junction17 --> node20
node20 --> junction19
junction19 --> node22
node22 --> junction21
junction21 -->|skip| junction23
junction21 --> node24
node24 --> junction23
junction23 --> node25
node25 --> endNode
startNode --> node27
node27 --> junction26
junction26 --> node29
node29 --> junction28
junction28 --> node31
node31 --> junction30
junction30 --> node33
node33 --> junction32
junction32 --> node35
node35 --> junction34
junction34 --> node36
node36 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node5,node16,node20,node22,node27,node31,node35 terminal;
class node3,node7,node9,node11,node13,node14,node18,node24,node25,node29,node33,node36 production;
class junction0,junction1,junction4,junction6,junction8,junction10,junction12,junction15,junction17,junction19,junction21,junction23,junction26,junction28,junction30,junction32,junction34 junction;
```

## PropertyAssignment

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["PropertyName"]
junction2((+))
node3([":"])
node4["AssignmentExpression"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3 terminal;
class node1,node4 production;
class junction0,junction2 junction;
```

## ShorthandProperty

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["IdentifierReference"]
junction2((+))
node3(["?"])
junction4((+))
node5(["="])
node6["AssignmentExpression"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 -->|skip| endNode
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3,node5 terminal;
class node1,node6 production;
class junction0,junction2,junction4 junction;
```

## PropertyName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["IdentifierName"]
node1["StringLiteral"]
node2["NumericLiteral"]
node3["BigIntLiteral"]
node4["PrivateIdentifier"]
junction5((+))
node6(["["])
junction7((+))
node8["Expression"]
node9(["]"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
startNode --> node6
node6 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node9
node9 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node6,node9 terminal;
class node0,node1,node2,node3,node4,node8 production;
class junction5,junction7 junction;
```

## TemplateLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["NoSubstitutionTemplate"]
junction1((+))
node2["TemplateHead"]
junction3((+))
junction4((+))
junction5((+))
junction6((+))
node7["Expression"]
node8["TemplateMiddle"]
junction9((+))
node10["Expression"]
node11["TemplateTail"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 -->|zero| junction3
junction1 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> junction5
junction5 -->|repeat| junction4
junction5 --> junction3
junction3 --> node10
node10 --> junction9
junction9 --> node11
node11 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node2,node7,node8,node10,node11 production;
class junction1,junction3,junction4,junction5,junction6,junction9 junction;
```

## JsxElement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["JsxSelfClosingElement"]
junction1((+))
node2(["<"])
junction3((+))
node4["JsxElementName"]
junction5((+))
node6["TypeArguments"]
junction7((+))
node8["JsxAttributes"]
junction9((+))
node10([">"])
junction11((+))
junction12((+))
junction13((+))
node14["JsxChild"]
junction15((+))
node16(["</"])
junction17((+))
node18["JsxElementName"]
node19([">"])
junction20((+))
node21(["<"])
junction22((+))
node23([">"])
junction24((+))
junction25((+))
junction26((+))
node27["JsxChild"]
junction28((+))
node29(["</"])
node30([">"])
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction3 -->|skip| junction5
junction3 --> node6
node6 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 -->|zero| junction11
junction9 --> junction12
junction12 --> node14
node14 --> junction13
junction13 -->|repeat| junction12
junction13 --> junction11
junction11 --> node16
node16 --> junction15
junction15 --> node18
node18 --> junction17
junction17 --> node19
node19 --> endNode
startNode --> node21
node21 --> junction20
junction20 --> node23
node23 --> junction22
junction22 -->|zero| junction24
junction22 --> junction25
junction25 --> node27
node27 --> junction26
junction26 -->|repeat| junction25
junction26 --> junction24
junction24 --> node29
node29 --> junction28
junction28 --> node30
node30 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node10,node16,node19,node21,node23,node29,node30 terminal;
class node0,node4,node6,node8,node14,node18,node27 production;
class junction1,junction3,junction5,junction7,junction9,junction11,junction12,junction13,junction15,junction17,junction20,junction22,junction24,junction25,junction26,junction28 junction;
```

## JsxSelfClosingElement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["<"])
junction2((+))
node3["JsxElementName"]
junction4((+))
node5["TypeArguments"]
junction6((+))
node7["JsxAttributes"]
junction8((+))
node9(["/"])
node10([">"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node9,node10 terminal;
class node3,node5,node7 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## JsxElementName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["JsxTagName"]
junction2((+))
junction3((+))
junction4((+))
node5(["."])
node6["JsxIdentifier"]
node7["JsxNamespacedName"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
startNode --> node7
node7 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5 terminal;
class node1,node6,node7 production;
class junction0,junction2,junction3,junction4 junction;
```

## JsxTagName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["JsxIdentifier"]
node1(["this"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node0 production;
```

## JsxNamespacedName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["JsxIdentifier"]
junction2((+))
node3([":"])
node4["JsxIdentifier"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3 terminal;
class node1,node4 production;
class junction0,junction2 junction;
```

## JsxAttributes

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["JsxAttribute"]
node3["JsxSpreadAttribute"]
startNode -->|zero| endNode
startNode --> junction0
junction0 --> node2
node2 --> junction1
junction0 --> node3
node3 --> junction1
junction1 -->|repeat| junction0
junction1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node3 production;
class junction0,junction1 junction;
```

## JsxAttribute

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["JsxAttributeName"]
junction2((+))
node3(["="])
node4["JsxAttributeValue"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3 terminal;
class node1,node4 production;
class junction0,junction2 junction;
```

## JsxAttributeName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["JsxIdentifier"]
node1["JsxNamespacedName"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 production;
```

## JsxAttributeValue

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["StringLiteral"]
junction1((+))
node2(["{"])
junction3((+))
node4["Expression"]
node5(["}"])
node6["JsxElement"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 -->|skip| junction3
junction1 --> node4
node4 --> junction3
junction3 --> node5
node5 --> endNode
startNode --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node5 terminal;
class node0,node4,node6 production;
class junction1,junction3 junction;
```

## JsxSpreadAttribute

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
node3(["..."])
junction4((+))
node5["Expression"]
node6(["}"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node6 terminal;
class node5 production;
class junction0,junction2,junction4 junction;
```

## JsxChild

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["JsxText"]
node1["JsxElement"]
junction2((+))
node3(["{"])
junction4((+))
node5(["..."])
junction6((+))
node7["Expression"]
node8(["}"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 -->|skip| junction6
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3,node5,node8 terminal;
class node0,node1,node7 production;
class junction2,junction4,junction6 junction;
```

## EntityName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["IdentifierName"]
junction2((+))
junction3((+))
junction4((+))
node5(["."])
node6["IdentifierName"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction3 -->|repeat| junction2
junction3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5 terminal;
class node1,node6 production;
class junction0,junction2,junction3,junction4 junction;
```

## MetaProperty

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["new"])
node2(["import"])
junction3((+))
node4(["."])
node5["IdentifierName"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node4
node4 --> junction3
junction3 --> node5
node5 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node4 terminal;
class node5 production;
class junction0,junction3 junction;
```

## IdentifierReference

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Identifier"]
node1(["await"])
node2(["yield"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2 terminal;
class node0 production;
```

## Identifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Scanner Identifier token, including ECMAScript Unicode IdentifierStart/IdentifierPart and Unicode escapes"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## IdentifierName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Identifier or reserved word permitted after #quot;.#quot; or as a property/module-export name"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## PrivateIdentifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
node2["IdentifierName"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1 terminal;
class node2 production;
class junction0 junction;
```

## StringLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Scanner StringLiteral token: quoted string with ECMAScript escapes and no unescaped line terminator"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## NumericLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Scanner NumericLiteral token: decimal, binary, octal, or hexadecimal numeric form with separators and optional exponent"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## BigIntLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Scanner BigIntLiteral token: integer NumericLiteral form followed by #quot;n#quot;"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## Literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["NullLiteral"]
node1["BooleanLiteral"]
node2["NumericLiteral"]
node3["BigIntLiteral"]
node4["StringLiteral"]
node5["RegularExpressionLiteral"]
node6["TemplateLiteral"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node3
node3 --> endNode
startNode --> node4
node4 --> endNode
startNode --> node5
node5 --> endNode
startNode --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6 production;
```

## NullLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["null"])
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 terminal;
```

## BooleanLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["true"])
node1(["false"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1 terminal;
```

## NoSubstitutionTemplate

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Scanner template token containing no ${ ... } substitution"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## RegularExpressionLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Scanner RegularExpressionLiteral token: slash- delimited pattern and flags, with escapes and character-class rules as defined by ECMAScript"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## TemplateHead

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["template token ending in ${"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## TemplateMiddle

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["template continuation token ending in ${"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## TemplateTail

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["template continuation token ending in `"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## JsxIdentifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["JSX scanner identifier token; JSX name character rules"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## JsxText

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["raw JSX text token, including JSX whitespace"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```

## EndOfFile

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["scanner end-of-file token"]
startNode --> node0
node0 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0 pseudo;
```
