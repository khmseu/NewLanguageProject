# Grammar EBNF Mermaid diagrams

Incomplete next-language grammar from [Grammar.ebnf](./Grammar.ebnf), alongside the [HTML railroad reference](./Grammar-railroad.html). These diagrams preserve the source's approved/tentative status: unresolved expressions, semantic requirements, and external lexer/parser references remain explicitly incomplete.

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



## Production index (74)

- [`binding_declaration`](#binding_declaration)
- [`binding_or_type_parameter`](#binding_or_type_parameter)
- [`binding_subject`](#binding_subject)
- [`block`](#block)
- [`break_statement`](#break_statement)
- [`catch_block`](#catch_block)
- [`character_type`](#character_type)
- [`class_declaration`](#class_declaration)
- [`class_member`](#class_member)
- [`compilation_unit`](#compilation_unit) (root)
- [`constant_binding`](#constant_binding)
- [`constructed_reference_type`](#constructed_reference_type)
- [`constructor_declaration`](#constructor_declaration)
- [`continue_statement`](#continue_statement)
- [`control_statement`](#control_statement)
- [`enum_member`](#enum_member)
- [`enum_type`](#enum_type)
- [`expression`](#expression)
- [`expression_statement`](#expression_statement)
- [`field_collection`](#field_collection) (root)
- [`field_declaration`](#field_declaration)
- [`field_or_member_binding`](#field_or_member_binding)
- [`finally_block`](#finally_block)
- [`fixed_index_array_type`](#fixed_index_array_type)
- [`flat_type`](#flat_type) (root)
- [`floating_point_type`](#floating_point_type)
- [`for_initializer`](#for_initializer)
- [`for_statement`](#for_statement)
- [`for_update`](#for_update)
- [`function_expression`](#function_expression)
- [`function_type`](#function_type)
- [`identifier`](#identifier)
- [`identifier_application_package`](#identifier_application_package)
- [`if_statement`](#if_statement)
- [`indexed_field`](#indexed_field)
- [`initializer_expression`](#initializer_expression)
- [`integer_type`](#integer_type)
- [`interface_clause`](#interface_clause)
- [`interface_declaration`](#interface_declaration)
- [`interface_member`](#interface_member)
- [`method_declaration`](#method_declaration)
- [`method_signature`](#method_signature)
- [`mixin_type`](#mixin_type)
- [`module_declaration`](#module_declaration) (root)
- [`name_or_member_type`](#name_or_member_type) (root)
- [`named_field`](#named_field)
- [`nested_type_declaration`](#nested_type_declaration)
- [`package_header`](#package_header)
- [`parameter`](#parameter)
- [`parameter_list`](#parameter_list)
- [`primitive_flat_type`](#primitive_flat_type)
- [`qualified_name`](#qualified_name)
- [`reference_type`](#reference_type)
- [`reference_type_expression`](#reference_type_expression) (root)
- [`rest_parameter`](#rest_parameter)
- [`return_list`](#return_list)
- [`return_statement`](#return_statement)
- [`set_type`](#set_type)
- [`source_declaration`](#source_declaration)
- [`source_statement`](#source_statement)
- [`struct_type`](#struct_type)
- [`subrange_type`](#subrange_type)
- [`superclass_clause`](#superclass_clause)
- [`template_arguments`](#template_arguments)
- [`template_parameters`](#template_parameters)
- [`tentative_import_declaration`](#tentative_import_declaration) (root)
- [`tentative_package_header`](#tentative_package_header) (root)
- [`tentative_package_interface`](#tentative_package_interface) (root)
- [`throw_statement`](#throw_statement)
- [`try_statement`](#try_statement)
- [`type_declaration`](#type_declaration)
- [`type_expression`](#type_expression)
- [`variable_binding`](#variable_binding)
- [`while_statement`](#while_statement)

## compilation_unit

[Source production](./Grammar.ebnf)

```text
This file uses ISO/IEC 14977 : 1996(E) EBNF.
```

```text
NEXT-GRAMMAR LEVEL
This is the incomplete, ordinary-programming-language description layer
above Lexer.ebnf and Parser.ebnf. Terminal names such as identifier,
operator, literal, and group refer to their definitions in those files.

Approved productions describe DEC-011, DEC-019, DEC-020, DEC-063,
DEC-094, DEC-097 through DEC-103, and the related name-first bindings.
Tentative productions are marked as such and are not approved language
grammar or implemented syntax.
```

```text
1. Compilation unit and source structure
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["package_header"]
junction2((+))
junction3((+))
node4["source_declaration"]
startNode -->|skip| junction0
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

## package_header

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["identifier_application_package"]
junction2((+))
node3["qualified_name"]
node4([";"])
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
class node4 terminal;
class node1,node3 production;
class junction0,junction2 junction;
```

## identifier_application_package

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["package"])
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

## source_declaration

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["binding_declaration"]
node1["type_declaration"]
node2["control_statement"]
node3["expression_statement"]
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

## qualified_name

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["identifier"]
junction2((+))
junction3((+))
junction4((+))
node5(["."])
node6["identifier"]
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

## template_arguments

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
junction3((+))
node4["expression"]
junction5((+))
junction6((+))
junction7((+))
node8([","])
node9["expression"]
node10(["]"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction2
junction3 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction6
junction6 -->|repeat| junction5
junction6 --> junction2
junction2 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node8,node10 terminal;
class node4,node9 production;
class junction0,junction2,junction3,junction5,junction6,junction7 junction;
```

## template_parameters

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
junction3((+))
node4["binding_or_type_parameter"]
junction5((+))
junction6((+))
junction7((+))
node8([","])
node9["binding_or_type_parameter"]
node10(["]"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction2
junction3 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction6
junction6 -->|repeat| junction5
junction6 --> junction2
junction2 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node8,node10 terminal;
class node4,node9 production;
class junction0,junction2,junction3,junction5,junction6,junction7 junction;
```

## binding_or_type_parameter

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier"]
node1["binding_declaration"]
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

## binding_declaration

[Source production](./Grammar.ebnf)

```text
2. Name-first bindings and declarations
Approved binding model. Exact inference, scope, visibility, type/initializer
distinction and declaration-versus-definition semantics remain incomplete.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["constant_binding"]
node1["variable_binding"]
node2["type_declaration"]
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

## binding_subject

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["type_expression"]
node1["initializer_expression"]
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

## constant_binding

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
junction2((+))
node3["identifier"]
junction4((+))
node5([":"])
junction6((+))
node7["template_parameters"]
node8["binding_subject"]
startNode --> node1
node1 --> junction0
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
class node1,node5 terminal;
class node3,node7,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## variable_binding

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
junction2((+))
node3["identifier"]
junction4((+))
node5([":="])
junction6((+))
node7["template_parameters"]
node8["binding_subject"]
startNode --> node1
node1 --> junction0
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
class node1,node5 terminal;
class node3,node7,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## type_declaration

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
junction2((+))
node3["identifier"]
junction4((+))
node5(["::="])
junction6((+))
node7["template_parameters"]
node8["type_expression"]
startNode --> node1
node1 --> junction0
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
class node1,node5 terminal;
class node3,node7,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## initializer_expression

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["expression"]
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

## expression

[Source production](./Grammar.ebnf)

```text
3. Expressions, types and function forms
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["expression syntax from Parser.ebnf, without new parser productions"]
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

## expression_statement

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
node2([";"])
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
class node2 terminal;
class node1 production;
class junction0 junction;
```

## type_expression

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["expression"]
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

## name_or_member_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["qualified_name"]
node2["template_arguments"]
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

## function_expression

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
junction4((+))
node5["source_statement"]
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

## function_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
node3["parameter_list"]
junction4((+))
node5([")"])
junction6((+))
node7(["->"])
junction8((+))
node9(["("])
junction10((+))
node11["return_list"]
node12([")"])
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
class node1,node5,node7,node9,node12 terminal;
class node3,node11 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## parameter_list

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["parameter"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["parameter"]
startNode -->|skip| endNode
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

## parameter

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["binding_declaration"]
node1["identifier"]
node2["rest_parameter"]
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

## rest_parameter

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
junction2((+))
node3(["#"])
junction4((+))
node5["identifier"]
junction6((+))
node7([":"])
node8["type_expression"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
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
class node1,node3,node7 terminal;
class node5,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## return_list

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type_expression"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["type_expression"]
startNode -->|skip| endNode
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

## source_statement

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["binding_declaration"]
node1["control_statement"]
node2["expression_statement"]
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

## flat_type

[Source production](./Grammar.ebnf)

```text
4. Flat and reference type categories
These are semantic type categories, not approved concrete declarations.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["primitive_flat_type"]
node1["enum_type"]
node2["subrange_type"]
node3["set_type"]
node4["fixed_index_array_type"]
node5["struct_type"]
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

## primitive_flat_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["integer_type"]
node1["floating_point_type"]
node2["character_type"]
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

## integer_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["approved or predefined integer type name"]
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

## floating_point_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["approved or predefined floating-point type name"]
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

## character_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["approved or predefined character type name"]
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

## enum_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["enum"])
junction2((+))
node3(["{"])
junction4((+))
node5["enum_member"]
junction6((+))
junction7((+))
junction8((+))
junction9((+))
node10([","])
node11["enum_member"]
node12(["}"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 -->|zero| junction6
junction4 --> junction7
junction7 --> node10
node10 --> junction9
junction9 --> node11
node11 --> junction8
junction8 -->|repeat| junction7
junction8 --> junction6
junction6 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node10,node12 terminal;
class node5,node11 production;
class junction0,junction2,junction4,junction6,junction7,junction8,junction9 junction;
```

## enum_member

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["identifier"]
junction2((+))
node3(["="])
node4["expression"]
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

## subrange_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["subrange"])
junction2((+))
node3["expression"]
junction4((+))
node5(["..."])
node6["expression"]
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
class node1,node5 terminal;
class node3,node6 production;
class junction0,junction2,junction4 junction;
```

## set_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["set"])
junction2((+))
node3(["{"])
junction4((+))
node5["type_expression"]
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

## fixed_index_array_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["array"])
junction2((+))
node3(["["])
junction4((+))
node5["expression"]
junction6((+))
node7(["]"])
junction8((+))
node9(["of"])
node10["type_expression"]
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node7,node9 terminal;
class node5,node10 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## struct_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["struct"])
junction2((+))
node3(["{"])
junction4((+))
junction5((+))
junction6((+))
node7["field_or_member_binding"]
node8(["}"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|zero| junction4
junction2 --> junction5
junction5 --> node7
node7 --> junction6
junction6 -->|repeat| junction5
junction6 --> junction4
junction4 --> node8
node8 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node8 terminal;
class node7 production;
class junction0,junction2,junction4,junction5,junction6 junction;
```

## field_or_member_binding

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding_declaration"]
node2([";"])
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
class node2 terminal;
class node1 production;
class junction0 junction;
```

## reference_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["Object"])
node1["constructed_reference_type"]
node2["mixin_type"]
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
class node0 terminal;
class node1,node2 production;
```

## constructed_reference_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["qualified_name"]
node2["template_arguments"]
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

## mixin_type

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["qualified_name"]
node2["template_arguments"]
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

## reference_type_expression

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["reference_type"]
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

## field_collection

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
junction4((+))
node5["named_field"]
node6["indexed_field"]
node7(["}"])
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
class node1,node7 terminal;
class node5,node6 production;
class junction0,junction2,junction3,junction4 junction;
```

## named_field

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding_declaration"]
node2([";"])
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
class node2 terminal;
class node1 production;
class junction0 junction;
```

## indexed_field

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
node3["expression"]
junction4((+))
node5(["]"])
junction6((+))
node7([":"])
node8["type_expression"]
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
class node1,node5,node7 terminal;
class node3,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## module_declaration

[Source production](./Grammar.ebnf)

```text
5. Object-model source forms
The following is a tentative source skeleton over approved object-model
concepts. Inheritance, modifiers, constructors, visibility, instantiation,
mixin realization and runtime semantics remain unresolved.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
junction2((+))
node3["identifier"]
junction4((+))
node5(["::="])
junction6((+))
node7(["class"])
junction8((+))
node9(["{"])
junction10((+))
junction11((+))
junction12((+))
node13["class_member"]
node14(["}"])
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
junction12 -->|repeat| junction11
junction12 --> junction10
junction10 --> node14
node14 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node7,node9,node14 terminal;
class node3,node13 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction11,junction12 junction;
```

## class_declaration

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
junction2((+))
node3["identifier"]
junction4((+))
node5(["::="])
junction6((+))
node7(["class"])
junction8((+))
node9["template_parameters"]
junction10((+))
node11["superclass_clause"]
junction12((+))
node13["interface_clause"]
junction14((+))
node15(["{"])
junction16((+))
junction17((+))
junction18((+))
node19["class_member"]
node20(["}"])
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
junction8 -->|skip| junction10
junction8 --> node11
node11 --> junction10
junction10 -->|skip| junction12
junction10 --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 -->|zero| junction16
junction14 --> junction17
junction17 --> node19
node19 --> junction18
junction18 -->|repeat| junction17
junction18 --> junction16
junction16 --> node20
node20 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node7,node15,node20 terminal;
class node3,node9,node11,node13,node19 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction14,junction16,junction17,junction18 junction;
```

## superclass_clause

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["extends"])
node2["type_expression"]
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

## interface_clause

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["implements"])
junction2((+))
node3["type_expression"]
junction4((+))
junction5((+))
junction6((+))
node7([","])
node8["type_expression"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|zero| endNode
junction2 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node8
node8 --> junction5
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
class node1,node7 terminal;
class node3,node8 production;
class junction0,junction2,junction4,junction5,junction6 junction;
```

## class_member

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["field_declaration"]
node1["method_declaration"]
node2["constructor_declaration"]
node3["nested_type_declaration"]
node4([";"])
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
class node4 terminal;
class node0,node1,node2,node3 production;
```

## field_declaration

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding_declaration"]
node2([";"])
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
class node2 terminal;
class node1 production;
class junction0 junction;
```

## nested_type_declaration

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["class_declaration"]
node1["interface_declaration"]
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

## interface_declaration

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
junction2((+))
node3["identifier"]
junction4((+))
node5(["::="])
junction6((+))
node7(["interface"])
junction8((+))
node9["template_parameters"]
junction10((+))
node11(["{"])
junction12((+))
junction13((+))
junction14((+))
node15["interface_member"]
node16(["}"])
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
junction10 -->|zero| junction12
junction10 --> junction13
junction13 --> node15
node15 --> junction14
junction14 -->|repeat| junction13
junction14 --> junction12
junction12 --> node16
node16 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node7,node11,node16 terminal;
class node3,node9,node15 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction13,junction14 junction;
```

## interface_member

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["method_signature"]
node1["nested_type_declaration"]
node2([";"])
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
class node2 terminal;
class node0,node1 production;
```

## method_signature

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
junction2((+))
node3["identifier"]
junction4((+))
node5([":"])
junction6((+))
node7["function_type"]
node8([";"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 -->|skip| endNode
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
class node1,node5,node8 terminal;
class node3,node7 production;
class junction0,junction2,junction4,junction6 junction;
```

## method_declaration

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
junction2((+))
node3["identifier"]
junction4((+))
node5([":"])
junction6((+))
node7["function_type"]
node8["function_expression"]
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
class node1,node5 terminal;
class node3,node7,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## constructor_declaration

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
junction2((+))
node3["identifier"]
junction4((+))
node5([":"])
junction6((+))
node7(["("])
junction8((+))
node9["parameter_list"]
junction10((+))
node11([")"])
node12["function_expression"]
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
class node1,node5,node7,node11 terminal;
class node3,node9,node12 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## control_statement

[Source production](./Grammar.ebnf)

```text
6. Tentative predefined-identifier control forms
These forms are a CST adaptation, not approved parser productions.
Braces are scopes and not unselected aggregate literals.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["if_statement"]
node1["while_statement"]
node2["for_statement"]
node3["return_statement"]
node4["throw_statement"]
node5["break_statement"]
node6["continue_statement"]
node7["try_statement"]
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

## if_statement

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["if"])
junction2((+))
node3(["("])
junction4((+))
node5["expression"]
junction6((+))
node7([")"])
junction8((+))
node9["block"]
junction10((+))
junction11((+))
node12(["else"])
node13["block"]
node14([";"])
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
junction8 -->|skip| junction10
junction8 --> node12
node12 --> junction11
junction11 --> node13
node13 --> junction10
junction10 -->|skip| endNode
junction10 --> node14
node14 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node7,node12,node14 terminal;
class node5,node9,node13 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction11 junction;
```

## while_statement

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["while"])
junction2((+))
node3(["("])
junction4((+))
node5["expression"]
junction6((+))
node7([")"])
junction8((+))
node9["block"]
node10([";"])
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
class node1,node3,node7,node10 terminal;
class node5,node9 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## for_statement

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["for"])
junction2((+))
node3(["("])
junction4((+))
node5["for_initializer"]
junction6((+))
node7([";"])
junction8((+))
node9["expression"]
junction10((+))
node11([";"])
junction12((+))
node13["for_update"]
junction14((+))
node15([")"])
junction16((+))
node17["block"]
node18([";"])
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
junction8 --> node11
node11 --> junction10
junction10 -->|skip| junction12
junction10 --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 --> node17
node17 --> junction16
junction16 -->|skip| endNode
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
class node1,node3,node7,node11,node15,node18 terminal;
class node5,node9,node13,node17 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction14,junction16 junction;
```

## for_initializer

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["expression"]
node1["binding_declaration"]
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

## for_update

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["expression"]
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

## return_statement

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["return"])
junction2((+))
node3(["("])
junction4((+))
junction5((+))
node6["expression"]
junction7((+))
junction8((+))
junction9((+))
node10([","])
node11["expression"]
junction12((+))
node13([")"])
node14([";"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node6
node6 --> junction5
junction5 -->|zero| junction4
junction5 --> junction7
junction7 --> node10
node10 --> junction9
junction9 --> node11
node11 --> junction8
junction8 -->|repeat| junction7
junction8 --> junction4
junction4 --> node13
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
class node1,node3,node10,node13,node14 terminal;
class node6,node11 production;
class junction0,junction2,junction4,junction5,junction7,junction8,junction9,junction12 junction;
```

## throw_statement

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["throw"])
junction2((+))
node3(["("])
junction4((+))
node5["expression"]
junction6((+))
node7([")"])
node8([";"])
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
class node1,node3,node7,node8 terminal;
class node5 production;
class junction0,junction2,junction4,junction6 junction;
```

## break_statement

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["break"])
node2([";"])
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
class node1,node2 terminal;
class junction0 junction;
```

## continue_statement

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["continue"])
node2([";"])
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
class node1,node2 terminal;
class junction0 junction;
```

## try_statement

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["try"])
junction2((+))
node3["block"]
junction4((+))
junction5((+))
node6["catch_block"]
junction7((+))
junction8((+))
junction9((+))
node10["catch_block"]
node11["finally_block"]
node12["finally_block"]
node13([";"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node6
node6 --> junction5
junction5 -->|zero| junction7
junction5 --> junction8
junction8 --> node10
node10 --> junction9
junction9 -->|repeat| junction8
junction9 --> junction7
junction7 -->|skip| junction4
junction7 --> node11
node11 --> junction4
junction2 --> node12
node12 --> junction4
junction4 -->|skip| endNode
junction4 --> node13
node13 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node13 terminal;
class node3,node6,node10,node11,node12 production;
class junction0,junction2,junction4,junction5,junction7,junction8,junction9 junction;
```

## finally_block

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["finally"])
node2["block"]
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

## catch_block

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["catch"])
junction2((+))
node3(["("])
junction4((+))
node5["type_expression"]
junction6((+))
node7([")"])
node8["block"]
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

## block

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
junction4((+))
node5["source_statement"]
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

## tentative_package_header

[Source production](./Grammar.ebnf)

```text
7. Tentative name-first package and import forms
DEC-094 governs manifests, not source-language package headers.
The concrete header/export syntax below remains open.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["package"])
junction2((+))
node3["qualified_name"]
node4([";"])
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

## tentative_import_declaration

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["import"])
junction2((+))
node3["qualified_name"]
node4([";"])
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

## tentative_package_interface

[Source production](./Grammar.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["export"])
junction2((+))
node3["qualified_name"]
node4([";"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## identifier

[Source production](./Grammar.ebnf)

```text
Missing productions
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["an identifier_token from the Lexer"]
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
