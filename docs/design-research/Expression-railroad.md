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

## Production index (30)

- [`additive_level`](#additive_level)
- [`apply_level`](#apply_level)
- [`arrow_level`](#arrow_level)
- [`assignment_level`](#assignment_level)
- [`attribute_level`](#attribute_level)
- [`bitwise_and_level`](#bitwise_and_level)
- [`bitwise_or_level`](#bitwise_or_level)
- [`bitwise_xor_level`](#bitwise_xor_level)
- [`braced_expression`](#braced_expression)
- [`bracketed_expression`](#bracketed_expression)
- [`colon_level`](#colon_level)
- [`comma_level`](#comma_level)
- [`conditional_level`](#conditional_level)
- [`empty_operand`](#empty_operand)
- [`equality_level`](#equality_level)
- [`exponent_level`](#exponent_level)
- [`expression`](#expression) (root)
- [`left_arrow_level`](#left_arrow_level)
- [`logical_and_level`](#logical_and_level)
- [`logical_or_level`](#logical_or_level)
- [`member_level`](#member_level)
- [`multiplicative_level`](#multiplicative_level)
- [`name_level`](#name_level)
- [`operand`](#operand)
- [`parenthesized_expression`](#parenthesized_expression)
- [`prefix_postfix_level`](#prefix_postfix_level)
- [`relational_level`](#relational_level)
- [`sequence_level`](#sequence_level)
- [`shift_level`](#shift_level)
- [`spread_level`](#spread_level)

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
node4([";"])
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
class node4 terminal;
class node0,node2,node5 production;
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
node4([","])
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
class node4 terminal;
class node0,node2,node5 production;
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
node3(["..."])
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
class node3 terminal;
class node1,node4 production;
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
node3(["="])
node4([":="])
node5(["::="])
node6(["+="])
node7(["-="])
node8(["*="])
node9(["/="])
node10(["%="])
node11(["&="])
node12(["|="])
node13(["^="])
node14(["<<="])
node15([">>="])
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
class node3,node4,node5,node6,node7,node8,node9,node10,node11,node12,node13,node14,node15 terminal;
class node1,node16 production;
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
node3([":"])
node4(["::"])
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
class node3,node4 terminal;
class node1,node5 production;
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
node3(["?"])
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
class node3 terminal;
class node1,node4 production;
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
node3(["<-"])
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
class node3 terminal;
class node1,node4 production;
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
node4(["||"])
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
class node4 terminal;
class node0,node2,node5 production;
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
node4(["&&"])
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
class node4 terminal;
class node0,node2,node5 production;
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
node4(["=="])
node5(["!="])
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
class node4,node5 terminal;
class node0,node2,node6 production;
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
node4(["<"])
node5(["<="])
node6([">"])
node7([">="])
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
class node4,node5,node6,node7 terminal;
class node0,node2,node8 production;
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
node4(["|"])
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
class node4 terminal;
class node0,node2,node5 production;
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
node4(["^"])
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
class node4 terminal;
class node0,node2,node5 production;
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
node4(["&"])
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
class node4 terminal;
class node0,node2,node5 production;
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
node4(["<<"])
node5([">>"])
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
class node4,node5 terminal;
class node0,node2,node6 production;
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
node4(["+"])
node5(["-"])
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
class node4,node5 terminal;
class node0,node2,node6 production;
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
node4(["*"])
node5(["/"])
node6(["%"])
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
class node4,node5,node6 terminal;
class node0,node2,node7 production;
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
node3(["**"])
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
class node3 terminal;
class node1,node4 production;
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
node3(["++"])
node4(["--"])
node5(["!"])
node6(["~"])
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
class node3,node4,node5,node6 terminal;
class node1,node7 production;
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
node4(["@"])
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
class node4 terminal;
class node0,node2,node5 production;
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
node4["inserted APPLY operator"]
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
class node4 pseudo;
class node0,node2,node5 production;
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
node3(["->"])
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
class node3 terminal;
class node1,node4 production;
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
node4(["."])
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
class node4 terminal;
class node0,node2,node5 production;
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
node3(["#"])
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
class node3 terminal;
class node1,node4 production;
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
