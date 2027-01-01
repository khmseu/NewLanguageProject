# Expression EBNF Mermaid diagrams

Generated from [Expression.ebnf](./Expression.ebnf), alongside the [HTML railroad reference](./Expression-railroad.html). Each named source production has a diagram; references defined by another EBNF file link to its railroad reference.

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

```text
This file uses ISO/IEC 14977 : 1996(E) EBNF.
```

```text
Shapes of the finished parse tree. Precedence, associativity, and grouping
have already been resolved by the parser, so there are no binding levels
here and this grammar is deliberately ambiguous as a text grammar. For
binding, see docs/operator-binding.md.

Every operator node has exactly two operands (DEC-069). Where an operand is
missing in the source, the tree holds EMPTY, so prefix and postfix forms
need no separate shape (DEC-010/073). Whether a particular operand is legal
is decided by semantic analysis, not by the parser (DEC-009). Trivia and
error nodes are omitted.

Comments record decisions already made; "open" marks what has not been
decided. Language-Design.md remains the authority.
```

## Production index (58)

- [`add_assign_expression`](#add_assign_expression)
- [`add_expression`](#add_expression)
- [`and_assign_expression`](#and_assign_expression)
- [`apply_expression`](#apply_expression)
- [`arrow_expression`](#arrow_expression)
- [`assign_expression`](#assign_expression)
- [`attribute_expression`](#attribute_expression)
- [`bitwise_and_expression`](#bitwise_and_expression)
- [`bitwise_or_expression`](#bitwise_or_expression)
- [`bitwise_xor_expression`](#bitwise_xor_expression)
- [`braced_expression`](#braced_expression)
- [`bracketed_expression`](#bracketed_expression)
- [`character_expression`](#character_expression)
- [`colon_expression`](#colon_expression)
- [`comma_expression`](#comma_expression)
- [`complement_expression`](#complement_expression)
- [`decrement_expression`](#decrement_expression)
- [`divide_assign_expression`](#divide_assign_expression)
- [`divide_expression`](#divide_expression)
- [`double_colon_expression`](#double_colon_expression)
- [`empty_expression`](#empty_expression)
- [`equal_expression`](#equal_expression)
- [`exponent_expression`](#exponent_expression)
- [`expression`](#expression) (root)
- [`greater_equal_expression`](#greater_equal_expression)
- [`greater_expression`](#greater_expression)
- [`identifier_expression`](#identifier_expression)
- [`increment_expression`](#increment_expression)
- [`left_arrow_expression`](#left_arrow_expression)
- [`left_shift_assign_expression`](#left_shift_assign_expression)
- [`left_shift_expression`](#left_shift_expression)
- [`less_equal_expression`](#less_equal_expression)
- [`less_expression`](#less_expression)
- [`logical_and_expression`](#logical_and_expression)
- [`logical_or_expression`](#logical_or_expression)
- [`member_expression`](#member_expression)
- [`multiply_assign_expression`](#multiply_assign_expression)
- [`multiply_expression`](#multiply_expression)
- [`name_expression`](#name_expression)
- [`not_equal_expression`](#not_equal_expression)
- [`not_expression`](#not_expression)
- [`number_expression`](#number_expression)
- [`or_assign_expression`](#or_assign_expression)
- [`parenthesized_expression`](#parenthesized_expression)
- [`question_expression`](#question_expression)
- [`raw_string_expression`](#raw_string_expression)
- [`remainder_assign_expression`](#remainder_assign_expression)
- [`remainder_expression`](#remainder_expression)
- [`right_shift_assign_expression`](#right_shift_assign_expression)
- [`right_shift_expression`](#right_shift_expression)
- [`semicolon_expression`](#semicolon_expression)
- [`spread_expression`](#spread_expression)
- [`string_expression`](#string_expression)
- [`subtract_assign_expression`](#subtract_assign_expression)
- [`subtract_expression`](#subtract_expression)
- [`type_binding_expression`](#type_binding_expression)
- [`variable_binding_expression`](#variable_binding_expression)
- [`xor_assign_expression`](#xor_assign_expression)

## expression

[Source production](./Expression.ebnf)

```text
Any node of the tree.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_expression"]
node1["number_expression"]
node2["character_expression"]
node3["string_expression"]
node4["raw_string_expression"]
node5["empty_expression"]
node6["parenthesized_expression"]
node7["bracketed_expression"]
node8["braced_expression"]
node9["name_expression"]
node10["member_expression"]
node11["arrow_expression"]
node12["apply_expression"]
node13["attribute_expression"]
node14["increment_expression"]
node15["decrement_expression"]
node16["not_expression"]
node17["complement_expression"]
node18["exponent_expression"]
node19["multiply_expression"]
node20["divide_expression"]
node21["remainder_expression"]
node22["add_expression"]
node23["subtract_expression"]
node24["left_shift_expression"]
node25["right_shift_expression"]
node26["bitwise_and_expression"]
node27["bitwise_xor_expression"]
node28["bitwise_or_expression"]
node29["less_expression"]
node30["less_equal_expression"]
node31["greater_expression"]
node32["greater_equal_expression"]
node33["equal_expression"]
node34["not_equal_expression"]
node35["logical_and_expression"]
node36["logical_or_expression"]
node37["left_arrow_expression"]
node38["question_expression"]
node39["colon_expression"]
node40["double_colon_expression"]
node41["assign_expression"]
node42["variable_binding_expression"]
node43["type_binding_expression"]
node44["add_assign_expression"]
node45["subtract_assign_expression"]
node46["multiply_assign_expression"]
node47["divide_assign_expression"]
node48["remainder_assign_expression"]
node49["and_assign_expression"]
node50["or_assign_expression"]
node51["xor_assign_expression"]
node52["left_shift_assign_expression"]
node53["right_shift_assign_expression"]
node54["spread_expression"]
node55["comma_expression"]
node56["semicolon_expression"]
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
startNode --> node17
node17 --> endNode
startNode --> node18
node18 --> endNode
startNode --> node19
node19 --> endNode
startNode --> node20
node20 --> endNode
startNode --> node21
node21 --> endNode
startNode --> node22
node22 --> endNode
startNode --> node23
node23 --> endNode
startNode --> node24
node24 --> endNode
startNode --> node25
node25 --> endNode
startNode --> node26
node26 --> endNode
startNode --> node27
node27 --> endNode
startNode --> node28
node28 --> endNode
startNode --> node29
node29 --> endNode
startNode --> node30
node30 --> endNode
startNode --> node31
node31 --> endNode
startNode --> node32
node32 --> endNode
startNode --> node33
node33 --> endNode
startNode --> node34
node34 --> endNode
startNode --> node35
node35 --> endNode
startNode --> node36
node36 --> endNode
startNode --> node37
node37 --> endNode
startNode --> node38
node38 --> endNode
startNode --> node39
node39 --> endNode
startNode --> node40
node40 --> endNode
startNode --> node41
node41 --> endNode
startNode --> node42
node42 --> endNode
startNode --> node43
node43 --> endNode
startNode --> node44
node44 --> endNode
startNode --> node45
node45 --> endNode
startNode --> node46
node46 --> endNode
startNode --> node47
node47 --> endNode
startNode --> node48
node48 --> endNode
startNode --> node49
node49 --> endNode
startNode --> node50
node50 --> endNode
startNode --> node51
node51 --> endNode
startNode --> node52
node52 --> endNode
startNode --> node53
node53 --> endNode
startNode --> node54
node54 --> endNode
startNode --> node55
node55 --> endNode
startNode --> node56
node56 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12,node13,node14,node15,node16,node17,node18,node19,node20,node21,node22,node23,node24,node25,node26,node27,node28,node29,node30,node31,node32,node33,node34,node35,node36,node37,node38,node39,node40,node41,node42,node43,node44,node45,node46,node47,node48,node49,node50,node51,node52,node53,node54,node55,node56 production;
```

```text
Operands
```

## identifier_expression

[Source production](./Expression.ebnf)

```text
A name: XID_Start XID_Continue*, case-sensitive, looked up in NFKC form and
shown to users in NFC form (DEC-006/007/024). There are no keyword tokens;
keyword-like meaning comes from name lookup (DEC-053).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier token"]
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

## number_expression

[Source production](./Expression.ebnf)

```text
An integer or floating-point literal, optionally radix-based and with a
suffix introduced by '#' (DEC-047/089). A leading sign is not part of the
number; it is an operator. Suffix meanings, ranges, and rounding are open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["number token"]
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

## character_expression

[Source production](./Expression.ebnf)

```text
A '...' literal that decodes to exactly one Unicode scalar.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["character token"]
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

## string_expression

[Source production](./Expression.ebnf)

```text
A "..." literal with escapes; its content is NFC-normalized before the
ordinary escapes are processed (DEC-082).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["string token"]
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

## raw_string_expression

[Source production](./Expression.ebnf)

```text
A tagged `TAG"content"TAG` literal. It may span lines, and only global
Unicode escapes are interpreted in it (DEC-026/027/055).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["raw string token"]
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

## empty_expression

[Source production](./Expression.ebnf)

```text
The inserted missing operand: between adjacent operators, at a missing end,
and as the content of an empty group or empty source (DEC-008/048/080).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["inserted EMPTY operand"]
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

```text
Groups: each matched pair acts as a single operand (DEC-072).
```

## parenthesized_expression

[Source production](./Expression.ebnf)

```text
Grouping (DEC-063). Also used for comma lists such as parameters.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
node3["expression"]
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

## bracketed_expression

[Source production](./Expression.ebnf)

```text
Template parameters and arguments (DEC-011/063). Array indexing syntax is
open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
node3["expression"]
node4(["]"])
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

## braced_expression

[Source production](./Expression.ebnf)

```text
A block, which defines a scope (DEC-063). Function bodies use this form.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
node3["expression"]
node4(["}"])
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

```text
Names, structure, and application
```

## name_expression

[Source production](./Expression.ebnf)

```text
Name declaration, written #name: the left operand is EMPTY. The binding
operators ':', ':=', and '::=' require this form on their left (DEC-096).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["#"])
node4["expression"]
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

## member_expression

[Source production](./Expression.ebnf)

```text
Member access. Detailed semantics are open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["."])
node4["expression"]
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

## arrow_expression

[Source production](./Expression.ebnf)

```text
Function definition and function type, as in (INPARAMS) -> (OUTPARAMS)
(DEC-037). Further details of the form are open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["->"])
node4["expression"]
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

## apply_expression

[Source production](./Expression.ebnf)

```text
Function application, inserted between adjacent operands (DEC-048).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3["inserted APPLY operator"]
node4["expression"]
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
class node3 pseudo;
class node1,node4 production;
class junction0,junction2 junction;
```

## attribute_expression

[Source production](./Expression.ebnf)

```text
Applies the attribute function on the right to the expression on the left.
With an EMPTY left operand, @ #name defines an attribute function (DEC-104).
Validating and executing attributes is not implemented.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["@"])
node4["expression"]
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

```text
Prefix and postfix operators: one operand is EMPTY
```

## increment_expression

[Source production](./Expression.ebnf)

```text
Increment. Which prefix and postfix forms are legal, and their effects, are
open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["++"])
node4["expression"]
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

## decrement_expression

[Source production](./Expression.ebnf)

```text
Decrement. Which prefix and postfix forms are legal, and their effects, are
open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["--"])
node4["expression"]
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

## not_expression

[Source production](./Expression.ebnf)

```text
Logical not. Legal forms are open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["!"])
node4["expression"]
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

## complement_expression

[Source production](./Expression.ebnf)

```text
Bitwise not. Legal forms are open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["~"])
node4["expression"]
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

```text
Arithmetic
```

## exponent_expression

[Source production](./Expression.ebnf)

```text
Exponentiation.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["**"])
node4["expression"]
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

## multiply_expression

[Source production](./Expression.ebnf)

```text
Multiplication. A form with EMPTY on the left is left to semantics.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["*"])
node4["expression"]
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

## divide_expression

[Source production](./Expression.ebnf)

```text
Division.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["/"])
node4["expression"]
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

## remainder_expression

[Source production](./Expression.ebnf)

```text
Modulo.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["%"])
node4["expression"]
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

## add_expression

[Source production](./Expression.ebnf)

```text
Addition. A prefix plus has EMPTY on the left.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["+"])
node4["expression"]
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

## subtract_expression

[Source production](./Expression.ebnf)

```text
Subtraction, or negation when the left operand is EMPTY. There is no special
rule for a * -b: its tree is (a * EMPTY) - b (DEC-065, approved for now).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["-"])
node4["expression"]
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

```text
Shifts and bit operations. Unsigned shift is excluded.
```

## left_shift_expression

[Source production](./Expression.ebnf)

```text
Left shift.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["<<"])
node4["expression"]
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

## right_shift_expression

[Source production](./Expression.ebnf)

```text
Right shift.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3([">>"])
node4["expression"]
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

## bitwise_and_expression

[Source production](./Expression.ebnf)

```text
Bitwise AND. A form with EMPTY on the left is left to semantics.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["&"])
node4["expression"]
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

## bitwise_xor_expression

[Source production](./Expression.ebnf)

```text
Bitwise exclusive OR, not exponentiation.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["^"])
node4["expression"]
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

## bitwise_or_expression

[Source production](./Expression.ebnf)

```text
Bitwise OR.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["|"])
node4["expression"]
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

```text
Comparison and logic
```

## less_expression

[Source production](./Expression.ebnf)

```text
Less than.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["<"])
node4["expression"]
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

## less_equal_expression

[Source production](./Expression.ebnf)

```text
Less than or equal.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["<="])
node4["expression"]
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

## greater_expression

[Source production](./Expression.ebnf)

```text
Greater than.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3([">"])
node4["expression"]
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

## greater_equal_expression

[Source production](./Expression.ebnf)

```text
Greater than or equal.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3([">="])
node4["expression"]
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

## equal_expression

[Source production](./Expression.ebnf)

```text
Equality.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["=="])
node4["expression"]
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

## not_equal_expression

[Source production](./Expression.ebnf)

```text
Inequality.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["!="])
node4["expression"]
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

## logical_and_expression

[Source production](./Expression.ebnf)

```text
Logical AND.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["&&"])
node4["expression"]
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

## logical_or_expression

[Source production](./Expression.ebnf)

```text
Logical OR.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["||"])
node4["expression"]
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

## left_arrow_expression

[Source production](./Expression.ebnf)

```text
Channel operation; its meaning and forms are open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["<-"])
node4["expression"]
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

```text
Conditionals and bindings
```

## question_expression

[Source production](./Expression.ebnf)

```text
Begins a conditional. c ? a : b has the tree (c ? a) : b, so this node is
the left operand of a ':' node. A conditional nested in the then-branch
needs parentheses (DEC-056).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["?"])
node4["expression"]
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

## colon_expression

[Source production](./Expression.ebnf)

```text
Either separates the arms of a conditional, or binds a constant when the
left operand is #name, as in #name : type (DEC-052/096).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3([":"])
node4["expression"]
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

## double_colon_expression

[Source production](./Expression.ebnf)

```text
Reserved. It parses, but has no valid operands (DEC-050/074).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["::"])
node4["expression"]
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

## assign_expression

[Source production](./Expression.ebnf)

```text
Assignment; also marks an initializer in a declaration, where
#name : type = value has the tree (#name : type) = value.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["="])
node4["expression"]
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

## variable_binding_expression

[Source production](./Expression.ebnf)

```text
Binds a variable. The left side declares a #name (DEC-052/096).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3([":="])
node4["expression"]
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

## type_binding_expression

[Source production](./Expression.ebnf)

```text
Binds a type. The left side declares a #name (DEC-052/096).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["::="])
node4["expression"]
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

```text
Compound assignments
```

## add_assign_expression

[Source production](./Expression.ebnf)

```text
Add and assign.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["+="])
node4["expression"]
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

## subtract_assign_expression

[Source production](./Expression.ebnf)

```text
Subtract and assign.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["-="])
node4["expression"]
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

## multiply_assign_expression

[Source production](./Expression.ebnf)

```text
Multiply and assign.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["*="])
node4["expression"]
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

## divide_assign_expression

[Source production](./Expression.ebnf)

```text
Divide and assign.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["/="])
node4["expression"]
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

## remainder_assign_expression

[Source production](./Expression.ebnf)

```text
Modulo and assign.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["%="])
node4["expression"]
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

## and_assign_expression

[Source production](./Expression.ebnf)

```text
Bitwise AND and assign.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["&="])
node4["expression"]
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

## or_assign_expression

[Source production](./Expression.ebnf)

```text
Bitwise OR and assign.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["|="])
node4["expression"]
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

## xor_assign_expression

[Source production](./Expression.ebnf)

```text
Bitwise exclusive OR and assign.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["^="])
node4["expression"]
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

## left_shift_assign_expression

[Source production](./Expression.ebnf)

```text
Left shift and assign.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["<<="])
node4["expression"]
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

## right_shift_assign_expression

[Source production](./Expression.ebnf)

```text
Right shift and assign.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3([">>="])
node4["expression"]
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

```text
Lists and sequences
```

## spread_expression

[Source production](./Expression.ebnf)

```text
Prefix spread: the left operand is EMPTY and the right one is required
(DEC-095). Its legal contexts are open. Using it for rest parameters is
tentative.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3(["..."])
node4["expression"]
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

## comma_expression

[Source production](./Expression.ebnf)

```text
Builds a list. Its expressions may, but need not, be evaluated in parallel
(DEC-064).
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3([","])
node4["expression"]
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

## semicolon_expression

[Source production](./Expression.ebnf)

```text
Sequence: the left expression is evaluated before the right. Newlines do not
insert it (DEC-051/064). The result value is open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
junction2((+))
node3([";"])
node4["expression"]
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
