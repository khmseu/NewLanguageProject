# Parser EBNF Mermaid diagrams

Generated from [Parser.ebnf](./Parser.ebnf), alongside the [HTML railroad reference](./Parser-railroad.html). Each named source production has a diagram; references defined by another EBNF file link to its railroad reference.

## Legend

- Blue rounded nodes are literal terminals.
- Purple nodes are pseudo-terminals.
- Green nodes reference productions defined in this EBNF file.
- Blue-violet nodes reference productions defined in another EBNF file.
- Dashed amber nodes are undefined references.
- Optional paths show a `skip` bypass; repetition loops show `zero` and
  `repeat` edges to represent zero or more occurrences.
- `Start` and `End` mark each production's entry and exit.

No undefined references.

```text
This file uses ISO/IEC 14977 : 1996(E) EBNF.
```

```text
Complete syntax and construction rules of the implemented generic parser.
The parser consumes the core lexer stream and does not recognize keywords,
declarations, function constructs, AST meanings, or semantic legality.
```

## Production index (82)

- [`additive_level`](#additive_level)
- [`apply_level`](#apply_level)
- [`arrow_level`](#arrow_level)
- [`assignment_level`](#assignment_level)
- [`attribute_level`](#attribute_level)
- [`binary_expression`](#binary_expression)
- [`bitwise_and_level`](#bitwise_and_level)
- [`bitwise_or_level`](#bitwise_or_level)
- [`bitwise_xor_level`](#bitwise_xor_level)
- [`colon_level`](#colon_level)
- [`comma_level`](#comma_level)
- [`conditional_level`](#conditional_level)
- [`contextual_operand_error`](#contextual_operand_error)
- [`contextual_operator_error`](#contextual_operator_error)
- [`delimiter_scope`](#delimiter_scope)
- [`eof_recovered_group`](#eof_recovered_group)
- [`equality_level`](#equality_level)
- [`error_operator_binding`](#error_operator_binding)
- [`error_part`](#error_part)
- [`explicit_operator`](#explicit_operator)
- [`exponent_level`](#exponent_level)
- [`first_alternating_item`](#first_alternating_item)
- [`grouping_diagnostic`](#grouping_diagnostic)
- [`inserted_apply`](#inserted_apply)
- [`inserted_empty`](#inserted_empty)
- [`inserted_or_source_item`](#inserted_or_source_item)
- [`invalid_character_length_diagnostic`](#invalid_character_length_diagnostic)
- [`invalid_literal_escape_diagnostic`](#invalid_literal_escape_diagnostic)
- [`invalid_number_diagnostic`](#invalid_number_diagnostic)
- [`invalid_operator_sequence_diagnostic`](#invalid_operator_sequence_diagnostic)
- [`invalid_unicode_escape_diagnostic`](#invalid_unicode_escape_diagnostic)
- [`invalid_utf8_diagnostic`](#invalid_utf8_diagnostic)
- [`left_arrow_level`](#left_arrow_level)
- [`lexer_operand_error`](#lexer_operand_error)
- [`lexical_diagnostic`](#lexical_diagnostic)
- [`logical_and_level`](#logical_and_level)
- [`logical_or_level`](#logical_or_level)
- [`member_level`](#member_level)
- [`minimal_alternating_sequence`](#minimal_alternating_sequence)
- [`missing_closing_delimiter_diagnostic`](#missing_closing_delimiter_diagnostic)
- [`multiplicative_level`](#multiplicative_level)
- [`name_binding_level`](#name_binding_level)
- [`non_associative_chain`](#non_associative_chain)
- [`non_associative_chain_diagnostic`](#non_associative_chain_diagnostic)
- [`non_associative_operator`](#non_associative_operator)
- [`operand`](#operand)
- [`operand_error`](#operand_error)
- [`operand_stack`](#operand_stack)
- [`operator`](#operator)
- [`operator_binding`](#operator_binding)
- [`operator_error`](#operator_error)
- [`parse_diagnostic`](#parse_diagnostic)
- [`parse_status`](#parse_status)
- [`parsed_group`](#parsed_group)
- [`parsed_sequence`](#parsed_sequence)
- [`parsed_source`](#parsed_source) (root)
- [`postfix_prefix_level`](#postfix_prefix_level)
- [`precedence_diagnostic`](#precedence_diagnostic)
- [`precedence_expression`](#precedence_expression)
- [`recovered_error_run`](#recovered_error_run)
- [`relational_level`](#relational_level)
- [`sequence_level`](#sequence_level)
- [`shift_level`](#shift_level)
- [`shunting_yard_parse`](#shunting_yard_parse)
- [`source_operand`](#source_operand)
- [`source_operator`](#source_operator)
- [`source_or_inserted_operator`](#source_or_inserted_operator)
- [`spread_level`](#spread_level)
- [`structural_entry`](#structural_entry)
- [`structural_sequence`](#structural_sequence)
- [`synthetic_closer`](#synthetic_closer)
- [`touching_operands_diagnostic`](#touching_operands_diagnostic)
- [`trivia`](#trivia)
- [`trivia_only_sequence`](#trivia_only_sequence)
- [`trivia_or_structural_entry`](#trivia_or_structural_entry)
- [`unexpected_closer_error`](#unexpected_closer_error)
- [`unexpected_closing_delimiter_diagnostic`](#unexpected_closing_delimiter_diagnostic)
- [`unknown_operator_precedence_diagnostic`](#unknown_operator_precedence_diagnostic)
- [`unrecognized_character_diagnostic`](#unrecognized_character_diagnostic)
- [`unsupported_error_run`](#unsupported_error_run)
- [`unterminated_block_comment_diagnostic`](#unterminated_block_comment_diagnostic)
- [`unterminated_literal_diagnostic`](#unterminated_literal_diagnostic)

## parsed_source

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["parsed_sequence"]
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

## parsed_sequence

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["structural_sequence"]
node2["precedence_expression"]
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

## structural_sequence

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["trivia_only_sequence"]
junction1((+))
junction2((+))
junction3((+))
node4["trivia"]
junction5((+))
node6["structural_entry"]
junction7((+))
junction8((+))
node9["trivia_or_structural_entry"]
startNode --> node0
node0 --> endNode
startNode -->|zero| junction1
startNode --> junction2
junction2 --> node4
node4 --> junction3
junction3 -->|repeat| junction2
junction3 --> junction1
junction1 --> node6
node6 --> junction5
junction5 -->|zero| endNode
junction5 --> junction7
junction7 --> node9
node9 --> junction8
junction8 -->|repeat| junction7
junction8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node4,node6,node9 production;
class junction1,junction2,junction3,junction5,junction7,junction8 junction;
```

## trivia_only_sequence

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
junction2((+))
node3["trivia"]
node4["inserted_empty"]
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

## structural_entry

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["source_operand"]
node1["inserted_empty"]
node2["parsed_group"]
node3["explicit_operator"]
node4["inserted_apply"]
node5["operand_error"]
node6["operator_error"]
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

## trivia_or_structural_entry

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["trivia"]
node1["structural_entry"]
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

## trivia

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["bom_trivia"]
node1["whitespace_trivia"]
node2["line_comment"]
node3["block_comment"]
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
class node0,node1,node2,node3 external;
```

## source_operand

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_token"]
node1["number_token"]
node2["character_token"]
node3["string_token"]
node4["raw_string_token"]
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
class node0,node1,node2,node3,node4 external;
```

## explicit_operator

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["source_operator"]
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

## source_operator

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["operator_token"]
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
class node0 external;
```

## inserted_apply

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["APPLY"])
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

## inserted_empty

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["EMPTY"])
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

## operand_error

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["lexer_operand_error"]
node1["unexpected_closer_error"]
node2["contextual_operand_error"]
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

## operator_error

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["contextual_operator_error"]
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

## lexer_operand_error

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["invalid_number_token"]
node1["malformed_literal_token"]
node2["touching_operand_token"]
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
class node0,node1,node2 external;
```

## unexpected_closer_error

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([")"])
node1(["]"])
node2(["}"])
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

## contextual_operand_error

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["unsupported_error_run"]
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

## contextual_operator_error

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["unsupported_error_run"]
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

## unsupported_error_run

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["unsupported_region"]
node3["lexical_error_token"]
node4["unexpected_closer_error"]
node5["trivia"]
startNode -->|zero| endNode
startNode --> junction0
junction0 --> node2
node2 --> junction1
junction0 --> node3
node3 --> junction1
junction0 --> node4
node4 --> junction1
junction0 --> node5
node5 --> junction1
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
class node4,node5 production;
class node2,node3 external;
class junction0,junction1 junction;
```

```text
Delimiter grouping
```

## parsed_group

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
node3["parsed_sequence"]
node4([")"])
junction5((+))
node6(["{"])
junction7((+))
node8["parsed_sequence"]
node9(["}"])
junction10((+))
node11(["["])
junction12((+))
node13["parsed_sequence"]
node14(["]"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
startNode --> node6
node6 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node9
node9 --> endNode
startNode --> node11
node11 --> junction10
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
class node1,node4,node6,node9,node11,node14 terminal;
class node3,node8,node13 production;
class junction0,junction2,junction5,junction7,junction10,junction12 junction;
```

## eof_recovered_group

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
node3["parsed_sequence"]
junction4((+))
node5["synthetic_closer"]
node6([")"])
junction7((+))
node8(["{"])
junction9((+))
node10["parsed_sequence"]
junction11((+))
node12["synthetic_closer"]
node13(["}"])
junction14((+))
node15(["["])
junction16((+))
node17["parsed_sequence"]
junction18((+))
node19["synthetic_closer"]
node20(["]"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
startNode --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 --> node13
node13 --> endNode
startNode --> node15
node15 --> junction14
junction14 --> node17
node17 --> junction16
junction16 --> node19
node19 --> junction18
junction18 --> node20
node20 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6,node8,node13,node15,node20 terminal;
class node3,node5,node10,node12,node17,node19 production;
class junction0,junction2,junction4,junction7,junction9,junction11,junction14,junction16,junction18 junction;
```

## synthetic_closer

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["EOF closer insertion"])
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

## delimiter_scope

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["parsed_source"]
node1["eof_recovered_group"]
node2["parsed_group"]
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

```text
Group matching is innermost-first:
- '(' expects ')' ; '[' expects ']' ; '{' expects '}'.
- A matching closer closes the innermost open frame.
- A closer that mismatches or has no opener is preserved as an error.
- Each outstanding opener at EOF inserts its expected zero-width closer.
- Every group acts as one operand outside its interior sequence.
```

```text
Error collapse and alternation recovery
```

## recovered_error_run

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["error_part"]
junction2((+))
junction3((+))
junction4((+))
junction5((+))
junction6((+))
node7["trivia"]
node8["error_part"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 -->|zero| junction4
junction2 --> junction5
junction5 --> node7
node7 --> junction6
junction6 -->|repeat| junction5
junction6 --> junction4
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
class node1,node7,node8 production;
class junction0,junction2,junction3,junction4,junction5,junction6 junction;
```

## error_part

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["lexer_operand_error"]
node1["unsupported_region"]
node2["unexpected_closer_error"]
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
class node0,node2 production;
class node1 external;
```

```text
Consecutive error parts separated only by trivia collapse across the trivia.
Trivia before or after a run remains at scope level.
A run containing a lexically designated operand error is forced to operand.
Other runs choose operand or operator by minimizing inserted APPLY/EMPTY
against fixed neighboring entries; tie prefers operand.
```

## minimal_alternating_sequence

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["first_alternating_item"]
junction2((+))
junction3((+))
junction4((+))
node5["inserted_or_source_item"]
node6["first_alternating_item"]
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

## first_alternating_item

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["operand"]
node1["inserted_empty"]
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

## inserted_or_source_item

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["operator"]
node1["operand"]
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

## operand

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["source_operand"]
node1["parsed_group"]
node2["operand_error"]
node3["inserted_empty"]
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

## operator

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["explicit_operator"]
node1["inserted_apply"]
node2["operator_error"]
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

```text
Alternation insertion rules:
- If an empty/trivia-only scope has no significant entries, insert EMPTY.
- If two operands would be adjacent, insert APPLY at the following operand
  byte offset.
- If two operators would be adjacent, insert EMPTY at the following operator
  byte offset.
- If the sequence ends in an operator, append EMPTY at the operator's end.
- Prefix and postfix operator forms use ordinary EMPTY insertion.
- ... at its start uses grouping's generic prefix behavior: EMPTY, then ...
  as the operator, then the right operand.
```

```text
Precedence expression construction
```

## precedence_expression

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["binary_expression"]
node1["source_operand"]
node2["inserted_empty"]
node3["operand_error"]
node4["parsed_group"]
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

## binary_expression

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["precedence_expression"]
junction2((+))
node3["operator"]
node4["precedence_expression"]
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
class node1,node3,node4 production;
class junction0,junction2 junction;
```

```text
Each scope is reduced independently. Delimiter groups are parsed after
their interior scope and become one operand in the containing scope.
The structural CST is retained even if no expression tree is produced.
```

```text
Operator binding, tightest to loosest:
smaller implementation priority values bind more tightly.
```

## operator_binding

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["name_binding_level"]
node1["member_level"]
node2["arrow_level"]
node3["apply_level"]
node4["attribute_level"]
node5["postfix_prefix_level"]
node6["exponent_level"]
node7["multiplicative_level"]
node8["additive_level"]
node9["shift_level"]
node10["bitwise_and_level"]
node11["bitwise_xor_level"]
node12["bitwise_or_level"]
node13["relational_level"]
node14["equality_level"]
node15["logical_and_level"]
node16["logical_or_level"]
node17["left_arrow_level"]
node18["conditional_level"]
node19["colon_level"]
node20["assignment_level"]
node21["spread_level"]
node22["comma_level"]
node23["sequence_level"]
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12,node13,node14,node15,node16,node17,node18,node19,node20,node21,node22,node23 production;
```

## name_binding_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["#"])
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

## member_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["."])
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

## arrow_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["->"])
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

## apply_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["inserted_apply"]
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

## attribute_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["@"])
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

## postfix_prefix_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["!"])
node1(["++"])
node2(["--"])
node3(["~"])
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
class node0,node1,node2,node3 terminal;
```

## exponent_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["**"])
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

## multiplicative_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["*"])
node1(["/"])
node2(["%"])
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

## additive_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["+"])
node1(["-"])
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

## shift_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["<<"])
node1([">>"])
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

## bitwise_and_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["&"])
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

## bitwise_xor_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["^"])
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

## bitwise_or_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["|"])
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

## relational_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["<"])
node1(["<="])
node2([">"])
node3([">="])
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
class node0,node1,node2,node3 terminal;
```

## equality_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["=="])
node1(["!="])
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

## logical_and_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["&&"])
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

## logical_or_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["||"])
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

## left_arrow_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["<-"])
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

## conditional_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["?"])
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

## colon_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([":"])
node1(["::"])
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

## assignment_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["="])
node1([":="])
node2(["::="])
node3(["+="])
node4(["-="])
node5(["*="])
node6(["/="])
node7(["%="])
node8(["&="])
node9(["|="])
node10(["^="])
node11(["<<="])
node12([">>="])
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12 terminal;
```

## spread_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["..."])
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

## comma_level

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([","])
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

## sequence_level

[Source production](./Parser.ebnf)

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

```text
Level associativity:
- '#' and all postfix/prefix, arrow, conditional left-arrow, ::, ...,
  and level-21 chains: non-associative.
- '.', '@', and all multiplicative, additive, shift, bitwise, relational,
  equality, logical, comma, and sequence levels: left.
- '**', '?', ':', '::', assignment operators: right.
- APPLY: left.
Operators at one level share associativity.
```

```text
Operator precedence reduction
```

## shunting_yard_parse

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["operand_stack"]
junction2((+))
junction3((+))
junction4((+))
node5["source_or_inserted_operator"]
node6["operand_stack"]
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

## operand_stack

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["precedence_expression"]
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

## source_or_inserted_operator

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["explicit_operator"]
node1["inserted_apply"]
node2["operator_error"]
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

```text
Reduction rule:
with pending top operator P and incoming operator I:
reduce P before I when P.priority < I.priority;
reduce P before I at equal priority unless I is right-associative;
otherwise leave P pending.

Right-associative operators remain stacked at equal priority.
Equal-priority left-associative and non-associative operators reduce
immediately under the above rule. Ungrouped chains of equal non-associative
operators produce a non-associative-operator-chain diagnostic.
```

## non_associative_chain

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["non_associative_operator"]
junction2((+))
node3["non_associative_operator"]
junction4((+))
junction5((+))
node6["non_associative_operator"]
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
class node1,node3,node6 production;
class junction0,junction2,junction4,junction5 junction;
```

## non_associative_operator

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["name_binding_level"]
node1["arrow_level"]
node2["postfix_prefix_level"]
node3["left_arrow_level"]
node4["colon_level"]
node5["spread_level"]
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
class node0,node1,node2,node3,node4,node5 production;
```

```text
Error operator binding:
operator-classified collapsed errors bind tighter than every source operator
and are left-associative for binary CST reduction.
```

## error_operator_binding

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["operator_error"]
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

```text
Known-operator diagnostics:
@ has the DEC-104 attribute-application precedence; attribute-function
validation and execution remain outside this generic parser.
:: has a parser binding entry but is reserved and has no valid operands;
semantic validity is outside this parser.
Every malformed structural alternation produces invalid-operator-sequence.
```

## parse_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["lexical_diagnostic"]
node1["grouping_diagnostic"]
node2["precedence_diagnostic"]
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

## lexical_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["invalid_utf8_diagnostic"]
node1["invalid_unicode_escape_diagnostic"]
node2["unterminated_literal_diagnostic"]
node3["invalid_literal_escape_diagnostic"]
node4["invalid_character_length_diagnostic"]
node5["unterminated_block_comment_diagnostic"]
node6["unrecognized_character_diagnostic"]
node7["invalid_number_diagnostic"]
node8["touching_operands_diagnostic"]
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8 production;
```

## grouping_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["unexpected_closing_delimiter_diagnostic"]
node1["missing_closing_delimiter_diagnostic"]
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

## precedence_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["non_associative_chain_diagnostic"]
node1["unknown_operator_precedence_diagnostic"]
node2["invalid_operator_sequence_diagnostic"]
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

## invalid_utf8_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["invalid-utf8"])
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

## invalid_unicode_escape_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["invalid-unicode-escape"])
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

## unterminated_literal_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["unterminated-literal"])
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

## invalid_literal_escape_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["invalid-literal-escape"])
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

## invalid_character_length_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["invalid-character-length"])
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

## unterminated_block_comment_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["unterminated-block-comment"])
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

## unrecognized_character_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["unrecognized-character"])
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

## invalid_number_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["invalid-number"])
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

## touching_operands_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["touching-operands"])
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

## unexpected_closing_delimiter_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["unexpected-closing-delimiter"])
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

## missing_closing_delimiter_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["missing-closing-delimiter"])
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

## non_associative_chain_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["non-associative-operator-chain"])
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

## unknown_operator_precedence_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["unknown-operator-precedence"])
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

## invalid_operator_sequence_diagnostic

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["invalid-operator-sequence"])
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

## parse_status

[Source production](./Parser.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["complete"])
node1(["error"])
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
