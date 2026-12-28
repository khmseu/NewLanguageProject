# Expression EBNF Mermaid diagrams

Generated from [Expression.ebnf](./Expression.ebnf), alongside the [HTML railroad reference](./Expression-railroad.html). Each named source production has a diagram; references defined by another EBNF file link to its railroad reference.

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

## Production index (78)

- [`add_assign_operator`](#add_assign_operator)
- [`add_operator`](#add_operator)
- [`additive_level`](#additive_level)
- [`and_assign_operator`](#and_assign_operator)
- [`apply_level`](#apply_level)
- [`apply_operator`](#apply_operator)
- [`arrow_level`](#arrow_level)
- [`assign_operator`](#assign_operator)
- [`assignment_level`](#assignment_level)
- [`attribute_level`](#attribute_level)
- [`attribute_operator`](#attribute_operator)
- [`bitwise_and_level`](#bitwise_and_level)
- [`bitwise_and_operator`](#bitwise_and_operator)
- [`bitwise_or_level`](#bitwise_or_level)
- [`bitwise_or_operator`](#bitwise_or_operator)
- [`bitwise_xor_level`](#bitwise_xor_level)
- [`bitwise_xor_operator`](#bitwise_xor_operator)
- [`braced_expression`](#braced_expression)
- [`bracketed_expression`](#bracketed_expression)
- [`colon_level`](#colon_level)
- [`colon_operator`](#colon_operator)
- [`comma_level`](#comma_level)
- [`comma_operator`](#comma_operator)
- [`complement_operator`](#complement_operator)
- [`conditional_level`](#conditional_level)
- [`decrement_operator`](#decrement_operator)
- [`divide_assign_operator`](#divide_assign_operator)
- [`divide_operator`](#divide_operator)
- [`double_colon_operator`](#double_colon_operator)
- [`empty_operand`](#empty_operand)
- [`equal_operator`](#equal_operator)
- [`equality_level`](#equality_level)
- [`exponent_level`](#exponent_level)
- [`exponent_operator`](#exponent_operator)
- [`expression`](#expression) (root)
- [`greater_equal_operator`](#greater_equal_operator)
- [`greater_operator`](#greater_operator)
- [`increment_operator`](#increment_operator)
- [`left_arrow_level`](#left_arrow_level)
- [`left_arrow_operator`](#left_arrow_operator)
- [`left_shift_assign_operator`](#left_shift_assign_operator)
- [`left_shift_operator`](#left_shift_operator)
- [`less_equal_operator`](#less_equal_operator)
- [`less_operator`](#less_operator)
- [`logical_and_level`](#logical_and_level)
- [`logical_and_operator`](#logical_and_operator)
- [`logical_or_level`](#logical_or_level)
- [`logical_or_operator`](#logical_or_operator)
- [`member_level`](#member_level)
- [`member_operator`](#member_operator)
- [`multiplicative_level`](#multiplicative_level)
- [`multiply_assign_operator`](#multiply_assign_operator)
- [`multiply_operator`](#multiply_operator)
- [`name_level`](#name_level)
- [`name_operator`](#name_operator)
- [`not_equal_operator`](#not_equal_operator)
- [`not_operator`](#not_operator)
- [`operand`](#operand)
- [`or_assign_operator`](#or_assign_operator)
- [`parenthesized_expression`](#parenthesized_expression)
- [`prefix_postfix_level`](#prefix_postfix_level)
- [`question_operator`](#question_operator)
- [`relational_level`](#relational_level)
- [`remainder_assign_operator`](#remainder_assign_operator)
- [`remainder_operator`](#remainder_operator)
- [`right_arrow_operator`](#right_arrow_operator)
- [`right_shift_assign_operator`](#right_shift_assign_operator)
- [`right_shift_operator`](#right_shift_operator)
- [`semicolon_operator`](#semicolon_operator)
- [`sequence_level`](#sequence_level)
- [`shift_level`](#shift_level)
- [`spread_level`](#spread_level)
- [`spread_operator`](#spread_operator)
- [`subtract_assign_operator`](#subtract_assign_operator)
- [`subtract_operator`](#subtract_operator)
- [`type_binding_operator`](#type_binding_operator)
- [`variable_binding_operator`](#variable_binding_operator)
- [`xor_assign_operator`](#xor_assign_operator)

## expression

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["sequence_level"]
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

## sequence_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["comma_level"]
junction1((+))
node2["sequence_level"]
junction3((+))
node4["semicolon_operator"]
node5["comma_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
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
class node0,node2,node4,node5 production;
class junction1,junction3 junction;
```

## comma_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["spread_level"]
junction1((+))
node2["comma_level"]
junction3((+))
node4["comma_operator"]
node5["spread_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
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
class node0,node2,node4,node5 production;
class junction1,junction3 junction;
```

## spread_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["assignment_level"]
junction2((+))
node3["spread_operator"]
node4["assignment_level"]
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

## assignment_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["colon_level"]
junction2((+))
node3["assign_operator"]
node4["variable_binding_operator"]
node5["type_binding_operator"]
node6["add_assign_operator"]
node7["subtract_assign_operator"]
node8["multiply_assign_operator"]
node9["divide_assign_operator"]
node10["remainder_assign_operator"]
node11["and_assign_operator"]
node12["or_assign_operator"]
node13["xor_assign_operator"]
node14["left_shift_assign_operator"]
node15["right_shift_assign_operator"]
node16["assignment_level"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction0 --> node4
node4 --> junction2
junction0 --> node5
node5 --> junction2
junction0 --> node6
node6 --> junction2
junction0 --> node7
node7 --> junction2
junction0 --> node8
node8 --> junction2
junction0 --> node9
node9 --> junction2
junction0 --> node10
node10 --> junction2
junction0 --> node11
node11 --> junction2
junction0 --> node12
node12 --> junction2
junction0 --> node13
node13 --> junction2
junction0 --> node14
node14 --> junction2
junction0 --> node15
node15 --> junction2
junction2 --> node16
node16 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12,node13,node14,node15,node16 production;
class junction0,junction2 junction;
```

## colon_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["conditional_level"]
junction2((+))
node3["colon_operator"]
node4["double_colon_operator"]
node5["colon_level"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction0 --> node4
node4 --> junction2
junction2 --> node5
node5 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node4,node5 production;
class junction0,junction2 junction;
```

## conditional_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["left_arrow_level"]
junction2((+))
node3["question_operator"]
node4["conditional_level"]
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

## left_arrow_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["logical_or_level"]
junction2((+))
node3["left_arrow_operator"]
node4["logical_or_level"]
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

## logical_or_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["logical_and_level"]
junction1((+))
node2["logical_or_level"]
junction3((+))
node4["logical_or_operator"]
node5["logical_and_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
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
class node0,node2,node4,node5 production;
class junction1,junction3 junction;
```

## logical_and_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["equality_level"]
junction1((+))
node2["logical_and_level"]
junction3((+))
node4["logical_and_operator"]
node5["equality_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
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
class node0,node2,node4,node5 production;
class junction1,junction3 junction;
```

## equality_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["relational_level"]
junction1((+))
node2["equality_level"]
junction3((+))
node4["equal_operator"]
node5["not_equal_operator"]
node6["relational_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction1 --> node5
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
class node0,node2,node4,node5,node6 production;
class junction1,junction3 junction;
```

## relational_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["bitwise_or_level"]
junction1((+))
node2["relational_level"]
junction3((+))
node4["less_operator"]
node5["less_equal_operator"]
node6["greater_operator"]
node7["greater_equal_operator"]
node8["bitwise_or_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction1 --> node5
node5 --> junction3
junction1 --> node6
node6 --> junction3
junction1 --> node7
node7 --> junction3
junction3 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node2,node4,node5,node6,node7,node8 production;
class junction1,junction3 junction;
```

## bitwise_or_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["bitwise_xor_level"]
junction1((+))
node2["bitwise_or_level"]
junction3((+))
node4["bitwise_or_operator"]
node5["bitwise_xor_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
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
class node0,node2,node4,node5 production;
class junction1,junction3 junction;
```

## bitwise_xor_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["bitwise_and_level"]
junction1((+))
node2["bitwise_xor_level"]
junction3((+))
node4["bitwise_xor_operator"]
node5["bitwise_and_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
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
class node0,node2,node4,node5 production;
class junction1,junction3 junction;
```

## bitwise_and_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["shift_level"]
junction1((+))
node2["bitwise_and_level"]
junction3((+))
node4["bitwise_and_operator"]
node5["shift_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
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
class node0,node2,node4,node5 production;
class junction1,junction3 junction;
```

## shift_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["additive_level"]
junction1((+))
node2["shift_level"]
junction3((+))
node4["left_shift_operator"]
node5["right_shift_operator"]
node6["additive_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction1 --> node5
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
class node0,node2,node4,node5,node6 production;
class junction1,junction3 junction;
```

## additive_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["multiplicative_level"]
junction1((+))
node2["additive_level"]
junction3((+))
node4["add_operator"]
node5["subtract_operator"]
node6["multiplicative_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction1 --> node5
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
class node0,node2,node4,node5,node6 production;
class junction1,junction3 junction;
```

## multiplicative_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["exponent_level"]
junction1((+))
node2["multiplicative_level"]
junction3((+))
node4["multiply_operator"]
node5["divide_operator"]
node6["remainder_operator"]
node7["exponent_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction1 --> node5
node5 --> junction3
junction1 --> node6
node6 --> junction3
junction3 --> node7
node7 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node2,node4,node5,node6,node7 production;
class junction1,junction3 junction;
```

## exponent_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["prefix_postfix_level"]
junction2((+))
node3["exponent_operator"]
node4["exponent_level"]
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

## prefix_postfix_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["attribute_level"]
junction2((+))
node3["increment_operator"]
node4["decrement_operator"]
node5["not_operator"]
node6["complement_operator"]
node7["attribute_level"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction0 --> node4
node4 --> junction2
junction0 --> node5
node5 --> junction2
junction0 --> node6
node6 --> junction2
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
class node1,node3,node4,node5,node6,node7 production;
class junction0,junction2 junction;
```

## attribute_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["apply_level"]
junction1((+))
node2["attribute_level"]
junction3((+))
node4["attribute_operator"]
node5["apply_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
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
class node0,node2,node4,node5 production;
class junction1,junction3 junction;
```

## apply_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["arrow_level"]
junction1((+))
node2["apply_level"]
junction3((+))
node4["apply_operator"]
node5["arrow_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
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
class node0,node2,node4,node5 production;
class junction1,junction3 junction;
```

## arrow_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["member_level"]
junction2((+))
node3["right_arrow_operator"]
node4["member_level"]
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

## member_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["name_level"]
junction1((+))
node2["member_level"]
junction3((+))
node4["member_operator"]
node5["name_level"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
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
class node0,node2,node4,node5 production;
class junction1,junction3 junction;
```

## name_level

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["operand"]
junction2((+))
node3["name_operator"]
node4["operand"]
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

## operand

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_token"]
node1["number_token"]
node2["character_token"]
node3["string_token"]
node4["raw_string_token"]
node5["empty_operand"]
node6["parenthesized_expression"]
node7["bracketed_expression"]
node8["braced_expression"]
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
class node5,node6,node7,node8 production;
class node0,node1,node2,node3,node4 external;
```

## parenthesized_expression

[Source production](./Expression.ebnf)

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

## empty_operand

[Source production](./Expression.ebnf)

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

## name_operator

[Source production](./Expression.ebnf)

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

## member_operator

[Source production](./Expression.ebnf)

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

## right_arrow_operator

[Source production](./Expression.ebnf)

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

## apply_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["inserted APPLY operator"]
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

## attribute_operator

[Source production](./Expression.ebnf)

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

## increment_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["++"])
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

## decrement_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["--"])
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

## not_operator

[Source production](./Expression.ebnf)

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

## complement_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["~"])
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

## exponent_operator

[Source production](./Expression.ebnf)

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

## multiply_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["*"])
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

## divide_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["/"])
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

## remainder_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["%"])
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

## add_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["+"])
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

## subtract_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["-"])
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

## left_shift_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["<<"])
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

## right_shift_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([">>"])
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

## bitwise_and_operator

[Source production](./Expression.ebnf)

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

## bitwise_xor_operator

[Source production](./Expression.ebnf)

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

## bitwise_or_operator

[Source production](./Expression.ebnf)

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

## less_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["<"])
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

## less_equal_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["<="])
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

## greater_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([">"])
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

## greater_equal_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([">="])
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

## equal_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["=="])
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

## not_equal_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["!="])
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

## logical_and_operator

[Source production](./Expression.ebnf)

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

## logical_or_operator

[Source production](./Expression.ebnf)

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

## left_arrow_operator

[Source production](./Expression.ebnf)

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

## question_operator

[Source production](./Expression.ebnf)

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

## colon_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([":"])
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

## double_colon_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["::"])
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

## assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["="])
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

## variable_binding_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([":="])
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

## type_binding_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["::="])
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

## add_assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["+="])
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

## subtract_assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["-="])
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

## multiply_assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["*="])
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

## divide_assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["/="])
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

## remainder_assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["%="])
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

## and_assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["&="])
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

## or_assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["|="])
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

## xor_assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["^="])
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

## left_shift_assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["<<="])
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

## right_shift_assign_operator

[Source production](./Expression.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([">>="])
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

## spread_operator

[Source production](./Expression.ebnf)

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

## comma_operator

[Source production](./Expression.ebnf)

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

## semicolon_operator

[Source production](./Expression.ebnf)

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
