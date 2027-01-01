# Lexer EBNF Mermaid diagrams

Generated from [Lexer.ebnf](./Lexer.ebnf), alongside the [HTML railroad reference](./Lexer-railroad.html). Each named source production has a diagram; references defined by another EBNF file link to its railroad reference.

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

Undefined references: `utf8_replacement_unit`, `valid_unicode_scalar`.

No external references.

```text
This file uses ISO/IEC 14977 : 1996(E) EBNF.
```

```text
Complete syntax of the implemented core lexer.
Unicode property names, the NFC/NFKC normalizer, and malformed UTF-8
maximal-subpart recovery are defined by the implementation contracts below.
A terminal in braces is a scalar/pseudo-terminal, not a new literal spelling.
```

## Production index (89)

- [`ASCII_alphanumeric`](#ASCII_alphanumeric)
- [`ASCII_digit`](#ASCII_digit)
- [`ASCII_letter`](#ASCII_letter)
- [`backslash`](#backslash)
- [`binary_component`](#binary_component)
- [`binary_digit`](#binary_digit)
- [`block_comment`](#block_comment)
- [`block_comment_unit`](#block_comment_unit)
- [`bom_trivia`](#bom_trivia)
- [`character_token`](#character_token)
- [`control_character`](#control_character)
- [`core_item`](#core_item)
- [`core_token`](#core_token)
- [`core_trivia`](#core_trivia)
- [`CR`](#CR)
- [`decimal_component`](#decimal_component)
- [`decimal_digit`](#decimal_digit)
- [`decimal_exponent`](#decimal_exponent)
- [`decimal_field`](#decimal_field)
- [`decimal_float`](#decimal_float)
- [`decimal_integer`](#decimal_integer)
- [`decimal_point_significand`](#decimal_point_significand)
- [`decimal_significand`](#decimal_significand) (root)
- [`delimiter_token`](#delimiter_token)
- [`exponent_field`](#exponent_field)
- [`FF`](#FF)
- [`hard_line_break`](#hard_line_break)
- [`hexadecimal_component`](#hexadecimal_component)
- [`hexadecimal_digit`](#hexadecimal_digit)
- [`hexadecimal_float`](#hexadecimal_float)
- [`hexadecimal_significand`](#hexadecimal_significand)
- [`identifier_metadata`](#identifier_metadata) (root)
- [`identifier_or_number_candidate`](#identifier_or_number_candidate)
- [`identifier_token`](#identifier_token)
- [`initial_utf8_bom`](#initial_utf8_bom)
- [`invalid_number_token`](#invalid_number_token)
- [`invalid_unicode_escape_unit`](#invalid_unicode_escape_unit)
- [`lexed_source`](#lexed_source) (root)
- [`lexical_error_token`](#lexical_error_token)
- [`LF`](#LF)
- [`line_comment`](#line_comment)
- [`LS`](#LS)
- [`malformed_literal_token`](#malformed_literal_token)
- [`NEL`](#NEL)
- [`NFC_identifier`](#NFC_identifier)
- [`NFKC_identifier`](#NFKC_identifier)
- [`not_hard_line_break`](#not_hard_line_break)
- [`not_raw_closer`](#not_raw_closer)
- [`number_token`](#number_token)
- [`numeric_suffix`](#numeric_suffix)
- [`octal_component`](#octal_component)
- [`octal_digit`](#octal_digit)
- [`operator_token`](#operator_token)
- [`ordinary_character_content`](#ordinary_character_content)
- [`ordinary_content_unit`](#ordinary_content_unit)
- [`ordinary_escape`](#ordinary_escape)
- [`ordinary_source_unit`](#ordinary_source_unit)
- [`ordinary_string_content`](#ordinary_string_content)
- [`ordinary_string_unit`](#ordinary_string_unit)
- [`permissive_decimal_component`](#permissive_decimal_component)
- [`permissive_hex_component`](#permissive_hex_component)
- [`prefixed_integer`](#prefixed_integer)
- [`PS`](#PS)
- [`radix_digits`](#radix_digits)
- [`radix_field`](#radix_field)
- [`radix_integer`](#radix_integer)
- [`raw_content_unit`](#raw_content_unit)
- [`raw_string_content`](#raw_string_content)
- [`raw_string_token`](#raw_string_token)
- [`raw_tag`](#raw_tag)
- [`replacement_character`](#replacement_character)
- [`simple_escape`](#simple_escape)
- [`source_unit`](#source_unit) (root)
- [`string_token`](#string_token)
- [`suffix`](#suffix)
- [`touching_operand_token`](#touching_operand_token)
- [`translated_identifier`](#translated_identifier)
- [`translated_source`](#translated_source) (root)
- [`translated_unicode_escape`](#translated_unicode_escape)
- [`translated_unit`](#translated_unit)
- [`unicode_character_name_or_alias`](#unicode_character_name_or_alias)
- [`unicode_scalar`](#unicode_scalar) (root)
- [`unicode_white_space`](#unicode_white_space)
- [`unsupported_region`](#unsupported_region)
- [`unsupported_scalar`](#unsupported_scalar)
- [`VT`](#VT)
- [`whitespace_trivia`](#whitespace_trivia)
- [`xid_continue`](#xid_continue)
- [`xid_start`](#xid_start)

## lexed_source

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["initial_utf8_bom"]
junction2((+))
junction3((+))
junction4((+))
node5["core_item"]
node6["EOF"]
startNode -->|skip| junction0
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
class node6 pseudo;
class node1,node5 production;
class junction0,junction2,junction3,junction4 junction;
```

## core_item

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["core_token"]
node1["core_trivia"]
node2["unsupported_region"]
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
UTF-8 source processing
```

## initial_utf8_bom

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["three bytes EF BB BF at byte offset zero"]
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

## source_unit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["valid_unicode_scalar"]
node1["utf8_replacement_unit"]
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
class node0,node1 missing;
```

## translated_source

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["translated_unit"]
startNode -->|zero| endNode
startNode --> junction0
junction0 --> node2
node2 --> junction1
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
class node2 production;
class junction0,junction1 junction;
```

## translated_unit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["ordinary_source_unit"]
node1["translated_unicode_escape"]
node2["invalid_unicode_escape_unit"]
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

## ordinary_source_unit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one decoded Unicode scalar"]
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

## translated_unicode_escape

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["backslash"]
junction2((+))
node3(["u"])
junction4((+))
node5["hexadecimal_digit"]
junction6((+))
node7["hexadecimal_digit"]
junction8((+))
node9["hexadecimal_digit"]
node10["hexadecimal_digit"]
junction11((+))
node12["backslash"]
junction13((+))
node14(["U"])
junction15((+))
node16["hexadecimal_digit"]
junction17((+))
node18["hexadecimal_digit"]
junction19((+))
node20["hexadecimal_digit"]
junction21((+))
node22["hexadecimal_digit"]
junction23((+))
node24["hexadecimal_digit"]
junction25((+))
node26["hexadecimal_digit"]
junction27((+))
node28["hexadecimal_digit"]
node29["hexadecimal_digit"]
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
junction8 --> node10
node10 --> endNode
startNode --> node12
node12 --> junction11
junction11 --> node14
node14 --> junction13
junction13 --> node16
node16 --> junction15
junction15 --> node18
node18 --> junction17
junction17 --> node20
node20 --> junction19
junction19 --> node22
node22 --> junction21
junction21 --> node24
node24 --> junction23
junction23 --> node26
node26 --> junction25
junction25 --> node28
node28 --> junction27
junction27 --> node29
node29 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3,node14 terminal;
class node1,node5,node7,node9,node10,node12,node16,node18,node20,node22,node24,node26,node28,node29 production;
class junction0,junction2,junction4,junction6,junction8,junction11,junction13,junction15,junction17,junction19,junction21,junction23,junction25,junction27 junction;
```

## invalid_unicode_escape_unit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["replacement_character"]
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
Global escape translation is one pass. Escape output is not reprocessed.
\u and \U are eligible only when escape eligibility is true:
eligible = previous_output_was_escape OR trailing_backslashes_is_even.
Malformed or non-scalar escapes consume their fixed-width candidate and
produce U+FFFD; malformed UTF-8 remains diagnosed independently.
```

## hexadecimal_digit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["decimal_digit"]
node1(["A"])
node2(["B"])
node3(["C"])
node4(["D"])
node5(["E"])
node6(["F"])
node7(["a"])
node8(["b"])
node9(["c"])
node10(["d"])
node11(["e"])
node12(["f"])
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
class node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12 terminal;
class node0 production;
```

## unicode_scalar

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["a scalar value, excluding surrogate code points"]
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

## replacement_character

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["U+FFFD"]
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
Whitespace and comments
```

## core_trivia

[Source production](./Lexer.ebnf)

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
class node0,node1,node2,node3 production;
```

## bom_trivia

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["initial_utf8_bom"]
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

## whitespace_trivia

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["unicode_white_space"]
junction2((+))
junction3((+))
node4["unicode_white_space"]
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

## unicode_white_space

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one code point with Unicode 18.0.0 White_Space property"]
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

## line_comment

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["//"])
junction2((+))
junction3((+))
node4["not_hard_line_break"]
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
class node1 terminal;
class node4 production;
class junction0,junction2,junction3 junction;
```

## block_comment

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["/*"])
junction2((+))
junction3((+))
junction4((+))
node5["block_comment_unit"]
node6(["*/"])
junction7((+))
node8(["/*"])
junction9((+))
junction10((+))
node11["block_comment_unit"]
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
startNode --> node8
node8 --> junction7
junction7 -->|zero| endNode
junction7 --> junction9
junction9 --> node11
node11 --> junction10
junction10 -->|repeat| junction9
junction10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6,node8 terminal;
class node5,node11 production;
class junction0,junction2,junction3,junction4,junction7,junction9,junction10 junction;
```

## block_comment_unit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["any translated scalar except the closing '*' '/' pair"]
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

## not_hard_line_break

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one scalar that is not LF, CR, VT, FF, NEL, LS or PS"]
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

## hard_line_break

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["LF"]
node1["CR"]
junction2((+))
node3["CR"]
node4["LF"]
node5["VT"]
node6["FF"]
node7["NEL"]
node8["LS"]
node9["PS"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node3
node3 --> junction2
junction2 --> node4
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node3,node4,node5,node6,node7,node8,node9 production;
class junction2 junction;
```

## LF

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["U+000A"]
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

## CR

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["U+000D"]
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

## VT

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["U+000B"]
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

## FF

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["U+000C"]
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

## NEL

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["U+0085"]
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

## LS

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["U+2028"]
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

## PS

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["U+2029"]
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
Core token recognition
```

## core_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_token"]
node1["operator_token"]
node2["delimiter_token"]
node3["character_token"]
node4["string_token"]
node5["raw_string_token"]
node6["number_token"]
node7["lexical_error_token"]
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7 production;
```

## identifier_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["xid_start"]
junction2((+))
junction3((+))
node4["xid_continue"]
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

## xid_start

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one Unicode 18.0.0 XID_Start scalar"]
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

## xid_continue

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one Unicode 18.0.0 XID_Continue scalar"]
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

## delimiter_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["("])
node1([")"])
node2(["{"])
node3(["}"])
node4(["["])
node5(["]"])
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

## identifier_metadata

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["translated_identifier"]
junction2((+))
node3["NFC_identifier"]
node4["NFKC_identifier"]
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

## translated_identifier

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_token"]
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

## NFC_identifier

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["NFC(Unicode 18.0.0, identifier token text)"]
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

## NFKC_identifier

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["NFKC(Unicode 18.0.0, identifier token text)"]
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
Operators are matched longest-first. The list is fixed and exhaustive.
No keyword token kinds exist.
```

## operator_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["..."])
node1(["<<="])
node2([">>="])
node3(["::="])
node4(["++"])
node5(["--"])
node6(["**"])
node7(["<<"])
node8([">>"])
node9(["<="])
node10([">="])
node11(["=="])
node12(["!="])
node13(["&&"])
node14(["||"])
node15(["<-"])
node16(["->"])
node17([":="])
node18(["+="])
node19(["-="])
node20(["*="])
node21(["/="])
node22(["%="])
node23(["&="])
node24(["|="])
node25(["^="])
node26(["::"])
node27(["!"])
node28(["~"])
node29(["*"])
node30(["/"])
node31(["%"])
node32(["+"])
node33(["-"])
node34(["&"])
node35(["^"])
node36(["|"])
node37(["<"])
node38([">"])
node39(["="])
node40([":"])
node41(["?"])
node42(["#"])
node43(["."])
node44(["@"])
node45([","])
node46([";"])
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12,node13,node14,node15,node16,node17,node18,node19,node20,node21,node22,node23,node24,node25,node26,node27,node28,node29,node30,node31,node32,node33,node34,node35,node36,node37,node38,node39,node40,node41,node42,node43,node44,node45,node46 terminal;
```

```text
Literals
```

## character_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["'"])
junction2((+))
node3["ordinary_character_content"]
node4(["'"])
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

## string_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#quot;"])
junction2((+))
node3["ordinary_string_content"]
node4(["#quot;"])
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

## ordinary_character_content

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["ordinary_content_unit"]
startNode -->|zero| endNode
startNode --> junction0
junction0 --> node2
node2 --> junction1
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
class node2 production;
class junction0,junction1 junction;
```

## ordinary_string_content

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["ordinary_string_unit"]
startNode -->|zero| endNode
startNode --> junction0
junction0 --> node2
node2 --> junction1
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
class node2 production;
class junction0,junction1 junction;
```

## ordinary_content_unit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["any scalar except #quot;'#quot;, backslash or hard_line_break"]
node1["ordinary_escape"]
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
class node0 pseudo;
class node1 production;
```

## ordinary_string_unit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["any scalar except '#quot;', backslash or hard_line_break"]
node1["ordinary_escape"]
junction2((+))
node3["backslash"]
junction4((+))
node5["hard_line_break"]
junction6((+))
junction7((+))
node8([" "])
node9(["\t"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 -->|zero| endNode
junction4 --> junction6
junction6 --> node8
node8 --> junction7
junction6 --> node9
node9 --> junction7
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
class node8,node9 terminal;
class node0 pseudo;
class node1,node3,node5 production;
class junction2,junction4,junction6,junction7 junction;
```

## ordinary_escape

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["backslash"]
node2["simple_escape"]
junction3((+))
node4["backslash"]
junction5((+))
node6(["c"])
node7["control_character"]
junction8((+))
node9["backslash"]
junction10((+))
node11(["x"])
junction12((+))
node13(["{"])
junction14((+))
junction15((+))
node16["hexadecimal_digit"]
junction17((+))
junction18((+))
node19["hexadecimal_digit"]
node20(["}"])
junction21((+))
node22["backslash"]
junction23((+))
node24(["N"])
junction25((+))
node26(["{"])
junction27((+))
node28["unicode_character_name_or_alias"]
node29(["}"])
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
startNode --> node4
node4 --> junction3
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> endNode
startNode --> node9
node9 --> junction8
junction8 --> node11
node11 --> junction10
junction10 --> node13
node13 --> junction12
junction12 -->|skip| junction14
junction12 --> node16
node16 --> junction15
junction15 -->|zero| junction14
junction15 --> junction17
junction17 --> node19
node19 --> junction18
junction18 -->|repeat| junction17
junction18 --> junction14
junction14 --> node20
node20 --> endNode
startNode --> node22
node22 --> junction21
junction21 --> node24
node24 --> junction23
junction23 --> node26
node26 --> junction25
junction25 --> node28
node28 --> junction27
junction27 --> node29
node29 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node6,node11,node13,node20,node24,node26,node29 terminal;
class node1,node2,node4,node7,node9,node16,node19,node22,node28 production;
class junction0,junction3,junction5,junction8,junction10,junction12,junction14,junction15,junction17,junction18,junction21,junction23,junction25,junction27 junction;
```

## backslash

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["U+005C reverse solidus"]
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

## simple_escape

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["a"])
node1(["b"])
node2(["e"])
node3(["f"])
node4(["n"])
node5(["r"])
node6(["t"])
node7(["v"])
node8(["'"])
node9(["#quot;"])
node10["U+005C reverse solidus"]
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
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9 terminal;
class node10 pseudo;
```

## control_character

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one scalar U+003F through U+007E in the cX escape"]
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

## unicode_character_name_or_alias

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one Unicode 18.0.0 character name or official alias from a name lookup whose result is a Unicode scalar"]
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
Ordinary literal text is NFC-normalized before ordinary escape decoding.
Escapes are not applied again to normalize decoded output.
Invalid escapes use U+FFFD in a best-effort value and produce a diagnostic.
Character values must decode to exactly one Unicode scalar.
```

## raw_string_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["`"])
junction2((+))
node3["raw_tag"]
junction4((+))
node5(["#quot;"])
junction6((+))
node7["raw_string_content"]
junction8((+))
node9(["#quot;"])
junction10((+))
node11["raw_tag"]
node12(["`"])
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
class node1,node5,node9,node12 terminal;
class node3,node7,node11 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## raw_tag

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["ASCII_letter"]
node3["ASCII_digit"]
node4(["_"])
startNode -->|zero| endNode
startNode --> junction0
junction0 --> node2
node2 --> junction1
junction0 --> node3
node3 --> junction1
junction0 --> node4
node4 --> junction1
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
class node4 terminal;
class node2,node3 production;
class junction0,junction1 junction;
```

## raw_string_content

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["raw_content_unit"]
startNode -->|zero| endNode
startNode --> junction0
junction0 --> node2
node2 --> junction1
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
class node2 production;
class junction0,junction1 junction;
```

## raw_content_unit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["not_raw_closer"]
node1["hard_line_break"]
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

## not_raw_closer

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["any scalar not beginning the exact closing '#quot;', raw_tag, '`' sequence"]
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
Raw strings require the complete ASCII-tag opener. Raw tags have no
length limit. In raw values, line endings become LF and backslashes,
including ordinary escape-looking text, remain literal.
Global Unicode escape translation has already occurred.
```

```text
Unified numeric candidate recognition
```

## number_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["decimal_integer"]
node1["decimal_float"]
node2["prefixed_integer"]
node3["hexadecimal_float"]
node4["radix_integer"]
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

## decimal_integer

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decimal_field"]
node2["suffix"]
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

## decimal_field

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decimal_digit"]
junction2((+))
junction3((+))
node4["decimal_digit"]
node5(["_"])
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node4
node4 --> junction3
junction2 --> node5
node5 --> junction3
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
class node1,node4 production;
class junction0,junction2,junction3 junction;
```

## decimal_float

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decimal_point_significand"]
junction2((+))
node3["decimal_exponent"]
node4["suffix"]
junction5((+))
node6["decimal_field"]
junction7((+))
node8["decimal_exponent"]
node9["suffix"]
junction10((+))
node11(["."])
junction12((+))
node13["decimal_field"]
junction14((+))
node15["decimal_exponent"]
node16["suffix"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 -->|skip| endNode
junction2 --> node4
node4 --> endNode
startNode --> node6
node6 --> junction5
junction5 --> node8
node8 --> junction7
junction7 -->|skip| endNode
junction7 --> node9
node9 --> endNode
startNode --> node11
node11 --> junction10
junction10 --> node13
node13 --> junction12
junction12 -->|skip| junction14
junction12 --> node15
node15 --> junction14
junction14 -->|skip| endNode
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
class node11 terminal;
class node1,node3,node4,node6,node8,node9,node13,node15,node16 production;
class junction0,junction2,junction5,junction7,junction10,junction12,junction14 junction;
```

## decimal_significand

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["decimal_field"]
junction1((+))
node2["decimal_field"]
junction3((+))
node4(["."])
node5["permissive_decimal_component"]
junction6((+))
node7(["."])
node8["decimal_field"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction3 --> node5
node5 --> endNode
startNode --> node7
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
class node4,node7 terminal;
class node0,node2,node5,node8 production;
class junction1,junction3,junction6 junction;
```

## decimal_point_significand

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decimal_field"]
junction2((+))
node3(["."])
node4["permissive_decimal_component"]
junction5((+))
node6(["."])
node7["decimal_field"]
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
class node3,node6 terminal;
class node1,node4,node7 production;
class junction0,junction2,junction5 junction;
```

## decimal_exponent

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["e"])
node2(["E"])
junction3((+))
node4(["+"])
node5(["-"])
node6["exponent_field"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 -->|skip| junction3
junction0 --> node4
node4 --> junction3
junction0 --> node5
node5 --> junction3
junction3 --> node6
node6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node4,node5 terminal;
class node6 production;
class junction0,junction3 junction;
```

## exponent_field

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decimal_digit"]
junction2((+))
junction3((+))
node4["decimal_digit"]
node5(["_"])
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node4
node4 --> junction3
junction2 --> node5
node5 --> junction3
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
class node1,node4 production;
class junction0,junction2,junction3 junction;
```

## prefixed_integer

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["0b"])
node2(["0B"])
junction3((+))
node4["binary_component"]
node5["suffix"]
junction6((+))
node7(["0o"])
node8(["0O"])
junction9((+))
node10["octal_component"]
node11["suffix"]
junction12((+))
node13(["0d"])
node14(["0D"])
junction15((+))
node16["decimal_component"]
node17["suffix"]
junction18((+))
node19(["0x"])
node20(["0X"])
junction21((+))
node22["hexadecimal_component"]
node23["suffix"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node4
node4 --> junction3
junction3 -->|skip| endNode
junction3 --> node5
node5 --> endNode
startNode --> node7
node7 --> junction6
startNode --> node8
node8 --> junction6
junction6 --> node10
node10 --> junction9
junction9 -->|skip| endNode
junction9 --> node11
node11 --> endNode
startNode --> node13
node13 --> junction12
startNode --> node14
node14 --> junction12
junction12 --> node16
node16 --> junction15
junction15 -->|skip| endNode
junction15 --> node17
node17 --> endNode
startNode --> node19
node19 --> junction18
startNode --> node20
node20 --> junction18
junction18 --> node22
node22 --> junction21
junction21 -->|skip| endNode
junction21 --> node23
node23 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node7,node8,node13,node14,node19,node20 terminal;
class node4,node5,node10,node11,node16,node17,node22,node23 production;
class junction0,junction3,junction6,junction9,junction12,junction15,junction18,junction21 junction;
```

## binary_component

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["binary_digit"]
node3(["_"])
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
class node3 terminal;
class node2 production;
class junction0,junction1 junction;
```

## octal_component

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["octal_digit"]
node3(["_"])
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
class node3 terminal;
class node2 production;
class junction0,junction1 junction;
```

## decimal_component

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["decimal_digit"]
node3(["_"])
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
class node3 terminal;
class node2 production;
class junction0,junction1 junction;
```

## hexadecimal_component

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["hexadecimal_digit"]
node3(["_"])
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
class node3 terminal;
class node2 production;
class junction0,junction1 junction;
```

## hexadecimal_float

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["0x"])
node2(["0X"])
junction3((+))
node4["hexadecimal_significand"]
junction5((+))
node6(["p"])
node7(["P"])
junction8((+))
node9(["+"])
node10(["-"])
junction11((+))
node12["exponent_field"]
node13["suffix"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node4
node4 --> junction3
junction3 --> node6
node6 --> junction5
junction3 --> node7
node7 --> junction5
junction5 -->|skip| junction8
junction5 --> node9
node9 --> junction8
junction5 --> node10
node10 --> junction8
junction8 --> node12
node12 --> junction11
junction11 -->|skip| endNode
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
class node1,node2,node6,node7,node9,node10 terminal;
class node4,node12,node13 production;
class junction0,junction3,junction5,junction8,junction11 junction;
```

## hexadecimal_significand

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["hexadecimal_component"]
junction1((+))
node2["hexadecimal_component"]
junction3((+))
node4(["."])
node5["permissive_hex_component"]
junction6((+))
node7(["."])
node8["hexadecimal_component"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction3 --> node5
node5 --> endNode
startNode --> node7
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
class node4,node7 terminal;
class node0,node2,node5,node8 production;
class junction1,junction3,junction6 junction;
```

## permissive_decimal_component

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["ASCII_alphanumeric"]
node3(["_"])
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
class node3 terminal;
class node2 production;
class junction0,junction1 junction;
```

## permissive_hex_component

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["ASCII_alphanumeric"]
node3(["_"])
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
class node3 terminal;
class node2 production;
class junction0,junction1 junction;
```

## radix_integer

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["radix_field"]
junction2((+))
node3(["#"])
node4["radix_digits"]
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

## radix_field

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decimal_digit"]
junction2((+))
junction3((+))
node4["decimal_digit"]
node5(["_"])
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node4
node4 --> junction3
junction2 --> node5
node5 --> junction3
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
class node1,node4 production;
class junction0,junction2,junction3 junction;
```

## radix_digits

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["ASCII_alphanumeric"]
junction2((+))
junction3((+))
junction4((+))
node5["ASCII_alphanumeric"]
node6(["_"])
junction7((+))
node8(["#"])
node9["numeric_suffix"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| junction2
junction0 --> junction3
junction3 --> node5
node5 --> junction4
junction3 --> node6
node6 --> junction4
junction4 -->|repeat| junction3
junction4 --> junction2
junction2 -->|skip| endNode
junction2 --> node8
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
class node6,node8 terminal;
class node1,node5,node9 production;
class junction0,junction2,junction3,junction4,junction7 junction;
```

## numeric_suffix

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["ASCII_alphanumeric"]
junction2((+))
junction3((+))
node4["ASCII_alphanumeric"]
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

## suffix

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
node2["numeric_suffix"]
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

## decimal_digit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["0"])
node1(["1"])
node2(["2"])
node3(["3"])
node4(["4"])
node5(["5"])
node6(["6"])
node7(["7"])
node8(["8"])
node9(["9"])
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9 terminal;
```

## binary_digit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["0"])
node1(["1"])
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

## octal_digit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["0"])
node1(["1"])
node2(["2"])
node3(["3"])
node4(["4"])
node5(["5"])
node6(["6"])
node7(["7"])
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7 terminal;
```

## ASCII_letter

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one ASCII letter A-Z or a-z"]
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

## ASCII_digit

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["decimal_digit"]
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

## ASCII_alphanumeric

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["ASCII_letter"]
node1["ASCII_digit"]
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

```text
Candidate validation and disambiguation:
- A candidate begins with a decimal digit or '.' followed by a digit.
- In a radix field, the bounded base is decimal 2 through 36.
- An unmarked integer's leading zeroes remain decimal.
- 0b, 0o, 0d and 0x select bases 2, 8, 10 and 16 case-insensitively.
- Radix digits use ASCII 0-9 and case-insensitive A-Z.
- One underscore may separate digits; it may not start/end a component or double.
- Decimal floats require decimal points or e/E exponents.
- Hexadecimal floats require p/P exponents.
- Exponents may carry a sign and contain only decimal digits/separators.
- A numeric suffix is nonempty ASCII alphanumeric text.
- The first '#' after an unmarked integer value 2-36 selects radix notation;
  a second '#' introduces the suffix. 0d forces decimal interpretation.
- The unified candidate is matched before component validation; invalid
  incomplete or malformed candidates never fall back to shorter valid tokens.
- Invalid numeric candidates are error operands with invalid-number.
```

## lexical_error_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["invalid_number_token"]
node1["touching_operand_token"]
node2["malformed_literal_token"]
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

## invalid_number_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one maximal numeric candidate that fails validation"]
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

## malformed_literal_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one malformed character, string, or raw-string candidate"]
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

## touching_operand_token

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["identifier_or_number_candidate"]
junction2((+))
junction3((+))
node4["identifier_or_number_candidate"]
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

## identifier_or_number_candidate

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_token"]
node1["number_token"]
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

## unsupported_region

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["unsupported_scalar"]
junction2((+))
junction3((+))
node4["unsupported_scalar"]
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

## unsupported_scalar

[Source production](./Lexer.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["one translated scalar with no core-token spelling and no source isError encoding that scalar"]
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
Lexing order and maximal matching:
 1. initial BOM trivia
 2. pinned Unicode whitespace
 3. line comment
 4. block comment
 5. XID identifier
 6. delimiter
 7. unified numeric candidate
 8. character, ordinary string, or complete raw-string candidate
 9. longest fixed operator
10. unsupported fallback
 Identifier/numeric touching runs merge into one error operand.
 Unsupported and source-error runs use separate fallback rules.
 Comments and whitespace separate but do not join surrounding tokens.
```
