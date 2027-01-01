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



## Production index (281)

- [`additive_expression`](#additive_expression)
- [`ambient_declaration`](#ambient_declaration)
- [`ambient_global_declaration`](#ambient_global_declaration)
- [`ambient_module_declaration`](#ambient_module_declaration)
- [`argument_list`](#argument_list)
- [`arguments`](#arguments)
- [`Arguments`](#Arguments) (root)
- [`array_binding_pattern`](#array_binding_pattern)
- [`array_literal`](#array_literal)
- [`array_type`](#array_type)
- [`arrow_function`](#arrow_function)
- [`arrow_parameters`](#arrow_parameters)
- [`as_clause`](#as_clause)
- [`assignment_expression`](#assignment_expression)
- [`assignment_operator`](#assignment_operator)
- [`AssignmentExpression`](#AssignmentExpression) (root)
- [`attribute_key`](#attribute_key)
- [`bigint_literal`](#bigint_literal)
- [`binary_expression_operator`](#binary_expression_operator)
- [`binary_integer_literal`](#binary_integer_literal)
- [`binding_element`](#binding_element)
- [`binding_element_list`](#binding_element_list)
- [`binding_identifier`](#binding_identifier)
- [`binding_identifier_or_pattern`](#binding_identifier_or_pattern)
- [`binding_list`](#binding_list)
- [`binding_pattern`](#binding_pattern)
- [`binding_property`](#binding_property)
- [`binding_property_list`](#binding_property_list)
- [`binding_rest_element`](#binding_rest_element)
- [`binding_rest_property`](#binding_rest_property)
- [`BindingIdentifier`](#BindingIdentifier) (root)
- [`BindingPattern`](#BindingPattern) (root)
- [`bitwise_and_expression`](#bitwise_and_expression)
- [`bitwise_or_expression`](#bitwise_or_expression)
- [`bitwise_xor_expression`](#bitwise_xor_expression)
- [`block`](#block)
- [`boolean_literal`](#boolean_literal)
- [`break_statement`](#break_statement)
- [`call_expression`](#call_expression)
- [`call_signature`](#call_signature)
- [`case_clause`](#case_clause)
- [`catch_clause`](#catch_clause)
- [`class_declaration`](#class_declaration)
- [`class_element`](#class_element)
- [`class_element_list`](#class_element_list)
- [`class_expression`](#class_expression)
- [`class_heritage`](#class_heritage)
- [`ClassDeclaration`](#ClassDeclaration) (root)
- [`ClassElement`](#ClassElement) (root)
- [`coalesce_expression`](#coalesce_expression)
- [`computed_property_name`](#computed_property_name)
- [`concise_body`](#concise_body)
- [`conditional_expression`](#conditional_expression)
- [`conditional_type`](#conditional_type)
- [`const_type`](#const_type)
- [`constraint`](#constraint)
- [`construct_signature`](#construct_signature)
- [`constructor_type`](#constructor_type)
- [`continue_statement`](#continue_statement)
- [`debugger_statement`](#debugger_statement)
- [`decimal_literal`](#decimal_literal)
- [`declaration`](#declaration)
- [`decorator`](#decorator)
- [`decorator_call_expression`](#decorator_call_expression)
- [`decorator_list`](#decorator_list)
- [`decorator_member_expression`](#decorator_member_expression)
- [`default_clause`](#default_clause)
- [`default_type`](#default_type)
- [`double_string_characters`](#double_string_characters)
- [`element_list`](#element_list)
- [`elision`](#elision)
- [`empty_statement`](#empty_statement)
- [`entity_name`](#entity_name)
- [`enum_body`](#enum_body)
- [`enum_declaration`](#enum_declaration)
- [`enum_member`](#enum_member)
- [`enum_member_list`](#enum_member_list)
- [`enum_value`](#enum_value)
- [`equality_expression`](#equality_expression)
- [`exponentiation_expression`](#exponentiation_expression)
- [`export_assignment`](#export_assignment) (root)
- [`export_declaration`](#export_declaration)
- [`export_from_clause`](#export_from_clause)
- [`export_namespace_element`](#export_namespace_element)
- [`export_specifier`](#export_specifier)
- [`exports_list`](#exports_list)
- [`expression`](#expression)
- [`Expression`](#Expression) (root)
- [`expression_statement`](#expression_statement)
- [`field_definition`](#field_definition)
- [`finally_clause`](#finally_clause)
- [`formal_parameter`](#formal_parameter)
- [`formal_parameter_list`](#formal_parameter_list)
- [`formal_parameters`](#formal_parameters)
- [`FormalParameters`](#FormalParameters) (root)
- [`from_clause`](#from_clause)
- [`function_body`](#function_body)
- [`function_declaration`](#function_declaration)
- [`function_expression`](#function_expression)
- [`function_type`](#function_type)
- [`FunctionBody`](#FunctionBody) (root)
- [`FunctionDeclaration`](#FunctionDeclaration) (root)
- [`get_signature`](#get_signature)
- [`hashbang_comment`](#hashbang_comment)
- [`heritage_clause`](#heritage_clause)
- [`heritage_expression`](#heritage_expression)
- [`heritage_expression_list`](#heritage_expression_list)
- [`hexadecimal_integer_literal`](#hexadecimal_integer_literal)
- [`identifier`](#identifier)
- [`identifier_name`](#identifier_name)
- [`identifier_part`](#identifier_part)
- [`identifier_path`](#identifier_path)
- [`identifier_reference`](#identifier_reference)
- [`identifier_start`](#identifier_start)
- [`IdentifierName`](#IdentifierName)
- [`IdentifierReference`](#IdentifierReference) (root)
- [`if_statement`](#if_statement)
- [`import_alias_declaration`](#import_alias_declaration)
- [`import_call_arguments`](#import_call_arguments)
- [`import_clause`](#import_clause)
- [`import_declaration`](#import_declaration)
- [`import_require_declaration`](#import_require_declaration)
- [`import_specifier`](#import_specifier)
- [`import_type`](#import_type)
- [`import_type_attribute`](#import_type_attribute)
- [`import_type_attribute_entries`](#import_type_attribute_entries)
- [`import_type_attribute_list`](#import_type_attribute_list)
- [`import_type_attribute_name`](#import_type_attribute_name)
- [`import_type_attributes`](#import_type_attributes) (root)
- [`ImportCallArguments`](#ImportCallArguments) (root)
- [`imported_binding`](#imported_binding)
- [`imported_default_binding`](#imported_default_binding)
- [`imports_list`](#imports_list)
- [`index_member_declaration`](#index_member_declaration)
- [`index_signature`](#index_signature)
- [`infer_type`](#infer_type) (root)
- [`initializer`](#initializer)
- [`Initializer`](#Initializer) (root)
- [`interface_declaration`](#interface_declaration)
- [`interface_extends_clause`](#interface_extends_clause)
- [`intersection_or_primary_type`](#intersection_or_primary_type)
- [`intersection_type`](#intersection_type)
- [`iteration_statement`](#iteration_statement)
- [`keyword_type_name`](#keyword_type_name)
- [`labelled_statement`](#labelled_statement)
- [`left_hand_side_expression`](#left_hand_side_expression)
- [`LeftHandSideExpression`](#LeftHandSideExpression) (root)
- [`lexical_declaration`](#lexical_declaration)
- [`LexicalDeclaration`](#LexicalDeclaration) (root)
- [`literal`](#literal)
- [`Literal`](#Literal) (root)
- [`literal_type`](#literal_type)
- [`logical_and_expression`](#logical_and_expression)
- [`logical_or_expression`](#logical_or_expression)
- [`mapped_type`](#mapped_type)
- [`mapped_type_clause`](#mapped_type_clause)
- [`member_expression`](#member_expression)
- [`MemberExpression`](#MemberExpression) (root)
- [`method_definition`](#method_definition)
- [`method_signature`](#method_signature)
- [`module_export_name`](#module_export_name)
- [`module_item`](#module_item)
- [`module_specifier`](#module_specifier)
- [`multiplicative_expression`](#multiplicative_expression)
- [`named_exports`](#named_exports)
- [`named_imports`](#named_imports)
- [`namespace_body`](#namespace_body)
- [`namespace_declaration`](#namespace_declaration)
- [`namespace_element`](#namespace_element)
- [`namespace_import`](#namespace_import)
- [`namespace_name`](#namespace_name)
- [`new_expression`](#new_expression)
- [`no_substitution_template`](#no_substitution_template)
- [`non_conditional_type`](#non_conditional_type)
- [`null_literal`](#null_literal)
- [`numeric_literal`](#numeric_literal)
- [`NumericLiteral`](#NumericLiteral) (root)
- [`object_binding_pattern`](#object_binding_pattern)
- [`object_literal`](#object_literal)
- [`object_type`](#object_type)
- [`octal_integer_literal`](#octal_integer_literal)
- [`optional_expression`](#optional_expression)
- [`optional_parameter`](#optional_parameter)
- [`optional_parameter_list`](#optional_parameter_list)
- [`parameter_list`](#parameter_list)
- [`parameter_modifier`](#parameter_modifier)
- [`parenthesized_type`](#parenthesized_type)
- [`postfix_type`](#postfix_type)
- [`predefined_type`](#predefined_type)
- [`primary_expression`](#primary_expression)
- [`primary_type`](#primary_type)
- [`PrimaryExpression`](#PrimaryExpression) (root)
- [`private_identifier`](#private_identifier)
- [`property_definition`](#property_definition)
- [`property_definition_list`](#property_definition_list)
- [`property_name`](#property_name)
- [`property_signature`](#property_signature)
- [`PropertyName`](#PropertyName) (root)
- [`question_modifier`](#question_modifier)
- [`readonly_modifier`](#readonly_modifier)
- [`regular_expression_literal`](#regular_expression_literal)
- [`relational_expression`](#relational_expression)
- [`required_parameter`](#required_parameter)
- [`required_parameter_list`](#required_parameter_list)
- [`rest_parameter`](#rest_parameter)
- [`return_statement`](#return_statement)
- [`return_type`](#return_type)
- [`return_type_annotation`](#return_type_annotation)
- [`set_signature`](#set_signature)
- [`shift_expression`](#shift_expression)
- [`short_circuit_expression`](#short_circuit_expression)
- [`single_string_characters`](#single_string_characters)
- [`statement`](#statement)
- [`statement_list_item`](#statement_list_item)
- [`string_literal`](#string_literal)
- [`StringLiteral`](#StringLiteral) (root)
- [`substitution_template`](#substitution_template)
- [`switch_statement`](#switch_statement)
- [`template_character`](#template_character)
- [`template_characters`](#template_characters)
- [`template_head`](#template_head)
- [`template_literal`](#template_literal)
- [`template_literal_head`](#template_literal_head)
- [`template_literal_middle`](#template_literal_middle)
- [`template_literal_tail`](#template_literal_tail)
- [`template_literal_type`](#template_literal_type)
- [`template_middle`](#template_middle)
- [`template_tail`](#template_tail)
- [`TemplateCharacters`](#TemplateCharacters) (root)
- [`TemplateHead`](#TemplateHead) (root)
- [`TemplateLiteral`](#TemplateLiteral) (root)
- [`TemplateMiddle`](#TemplateMiddle) (root)
- [`TemplateTail`](#TemplateTail) (root)
- [`this_type`](#this_type)
- [`throw_statement`](#throw_statement)
- [`try_statement`](#try_statement)
- [`ts_arrow_function`](#ts_arrow_function) (root)
- [`ts_catch_parameter`](#ts_catch_parameter)
- [`ts_function_declaration`](#ts_function_declaration) (root)
- [`ts_lexical_binding`](#ts_lexical_binding)
- [`ts_member_expression`](#ts_member_expression) (root)
- [`ts_relational_expression`](#ts_relational_expression) (root)
- [`ts_type_assertion`](#ts_type_assertion) (root)
- [`ts_variable_declaration`](#ts_variable_declaration) (root)
- [`tuple_element_type`](#tuple_element_type)
- [`tuple_element_types`](#tuple_element_types)
- [`tuple_type`](#tuple_type)
- [`type`](#type)
- [`type_alias_declaration`](#type_alias_declaration)
- [`type_annotation`](#type_annotation)
- [`type_argument_call_follow`](#type_argument_call_follow) (root)
- [`type_argument_list`](#type_argument_list)
- [`type_arguments`](#type_arguments)
- [`type_body`](#type_body)
- [`type_member`](#type_member)
- [`type_member_list`](#type_member_list)
- [`type_name`](#type_name)
- [`type_operator`](#type_operator)
- [`type_parameter`](#type_parameter)
- [`type_parameter_list`](#type_parameter_list)
- [`type_parameters`](#type_parameters)
- [`type_predicate`](#type_predicate)
- [`type_query`](#type_query)
- [`type_query_expression`](#type_query_expression)
- [`type_reference`](#type_reference)
- [`typescript_source_file`](#typescript_source_file) (root)
- [`unary_expression`](#unary_expression)
- [`UnaryExpression`](#UnaryExpression) (root)
- [`union_or_intersection_or_primary_type`](#union_or_intersection_or_primary_type)
- [`union_type`](#union_type)
- [`unique_formal_parameters`](#unique_formal_parameters)
- [`update_expression`](#update_expression)
- [`variable_declaration`](#variable_declaration)
- [`variable_declaration_list`](#variable_declaration_list)
- [`variable_statement`](#variable_statement)
- [`variance_annotation`](#variance_annotation)
- [`with_clause`](#with_clause)
- [`with_entries`](#with_entries)
- [`with_entry`](#with_entry)
- [`with_statement`](#with_statement)
- [`yield_expression`](#yield_expression)

## type_parameters

[Source production](./Experimental.ebnf)

```text
This file uses ISO/IEC 14977 : 1996(E) EBNF.
```

```text
EXPERIMENTAL TYPESCRIPT GRAMMAR
This draft records TypeScript-specific syntax for the TypeScript 7.1 /
ECMA-262 ES2027 grammar target. ECMAScript productions not changed by
TypeScript are represented by external production names. This is a grammar
inventory, not a static-semantic specification.

Source:
https://github.com/easrng/typescript-grammar
https://github.com/easrng/typescript-grammar/blob/main/grammar/typescript-syntax.emu
```

```text
1. Type parameters and arguments
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["<"])
junction2((+))
junction3((+))
node4["type_parameter_list"]
node5([","])
node6([">"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction2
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
class node1,node5,node6 terminal;
class node4 production;
class junction0,junction2,junction3 junction;
```

## type_parameter_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type_parameter"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["type_parameter"]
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

## type_parameter

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["const"])
junction2((+))
node3["variance_annotation"]
junction4((+))
node5["identifier"]
junction6((+))
node7["constraint"]
node8["default_type"]
startNode -->|skip| junction0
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
class node1 terminal;
class node3,node5,node7,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## variance_annotation

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["in"])
node1(["out"])
junction2((+))
node3(["in"])
node4(["out"])
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node3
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
class node0,node1,node3,node4 terminal;
class junction2 junction;
```

## constraint

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["extends"])
node2["type"]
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

## default_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["="])
node2["type"]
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

## type_arguments

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["<"])
junction2((+))
junction3((+))
node4["type_argument_list"]
node5([","])
node6([">"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction2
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
class node1,node5,node6 terminal;
class node4 production;
class junction0,junction2,junction3 junction;
```

## type_argument_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["type"]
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

## type

[Source production](./Experimental.ebnf)

```text
2. Type expressions
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["union_or_intersection_or_primary_type"]
node1["function_type"]
node2["constructor_type"]
node3["conditional_type"]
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

## conditional_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["union_or_intersection_or_primary_type"]
junction2((+))
node3["no_line_terminator_here"]
junction4((+))
node5(["extends"])
junction6((+))
node7["non_conditional_type"]
junction8((+))
node9(["?"])
junction10((+))
node11["type"]
junction12((+))
node13([":"])
node14["type"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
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
class node5,node9,node13 terminal;
class node3 pseudo;
class node1,node7,node11,node14 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12 junction;
```

## non_conditional_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["union_or_intersection_or_primary_type"]
node1["function_type"]
node2["constructor_type"]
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

## union_or_intersection_or_primary_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["union_type"]
node1["intersection_or_primary_type"]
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

## intersection_or_primary_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["intersection_type"]
node1["type_operator"]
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

## primary_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["parenthesized_type"]
node1["predefined_type"]
node2["type_reference"]
node3["object_type"]
node4["array_type"]
node5["tuple_type"]
node6["type_query"]
node7["this_type"]
node8["literal_type"]
node9["template_literal_type"]
node10["import_type"]
node11["mapped_type"]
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
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11 production;
```

## parenthesized_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
node3["type"]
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

## predefined_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["any"])
node1(["number"])
node2(["boolean"])
node3(["string"])
node4(["symbol"])
node5(["void"])
node6(["unknown"])
node7(["never"])
node8(["object"])
node9(["bigint"])
node10(["undefined"])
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

## type_reference

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type_name"]
junction2((+))
node3["no_line_terminator_here"]
node4["type_arguments"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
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
class node3 pseudo;
class node1,node4 production;
class junction0,junction2 junction;
```

## type_name

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier"]
junction1((+))
node2["type_name"]
junction3((+))
node4(["."])
node5["identifier"]
junction6((+))
node7["keyword_type_name"]
junction8((+))
node9(["."])
node10["identifier"]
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
class node4,node9 terminal;
class node0,node2,node5,node7,node10 production;
class junction1,junction3,junction6,junction8 junction;
```

## keyword_type_name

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

## namespace_name

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_reference"]
junction1((+))
node2["namespace_name"]
junction3((+))
node4(["."])
node5["identifier_reference"]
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

## object_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
node3["type_body"]
node4(["}"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## type_body

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type_member_list"]
node2([";"])
junction3((+))
node4["type_member_list"]
node5([","])
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node2
node2 --> endNode
startNode --> node4
node4 --> junction3
junction3 -->|skip| endNode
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
class node2,node5 terminal;
class node1,node4 production;
class junction0,junction3 junction;
```

## type_member_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type_member"]
junction2((+))
junction3((+))
junction4((+))
node5([";"])
node6([","])
node7["type_member"]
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

## type_member

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["property_signature"]
node1["call_signature"]
node2["construct_signature"]
node3["index_signature"]
node4["method_signature"]
node5["get_signature"]
node6["set_signature"]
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

## array_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["postfix_type"]
junction2((+))
node3["no_line_terminator_here"]
junction4((+))
node5(["["])
node6(["]"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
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
class node5,node6 terminal;
class node3 pseudo;
class node1 production;
class junction0,junction2,junction4 junction;
```

## tuple_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
junction3((+))
node4["tuple_element_types"]
node5([","])
node6(["]"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction2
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
class node1,node5,node6 terminal;
class node4 production;
class junction0,junction2,junction3 junction;
```

## tuple_element_types

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["tuple_element_type"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["tuple_element_type"]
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

## tuple_element_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["type"]
junction1((+))
node2["type"]
node3(["?"])
junction4((+))
node5(["..."])
node6["type"]
junction7((+))
node8["binding_identifier"]
junction9((+))
node10([":"])
node11["type"]
junction12((+))
node13["binding_identifier"]
junction14((+))
node15(["?"])
junction16((+))
node17([":"])
node18["type"]
junction19((+))
node20(["..."])
junction21((+))
node22["binding_identifier"]
junction23((+))
node24([":"])
node25["type"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node3
node3 --> endNode
startNode --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
startNode --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 --> node11
node11 --> endNode
startNode --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 --> node17
node17 --> junction16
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node3,node5,node10,node15,node17,node20,node24 terminal;
class node0,node2,node6,node8,node11,node13,node18,node22,node25 production;
class junction1,junction4,junction7,junction9,junction12,junction14,junction16,junction19,junction21,junction23 junction;
```

## union_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["|"])
junction2((+))
node3["union_or_intersection_or_primary_type"]
junction4((+))
node5(["|"])
node6["intersection_or_primary_type"]
junction7((+))
node8(["|"])
node9["union_or_intersection_or_primary_type"]
startNode -->|skip| junction0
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
class node1,node5,node8 terminal;
class node3,node6,node9 production;
class junction0,junction2,junction4,junction7 junction;
```

## intersection_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["&"])
junction2((+))
node3["intersection_or_primary_type"]
junction4((+))
node5(["&"])
node6["type_operator"]
junction7((+))
node8(["&"])
node9["intersection_or_primary_type"]
startNode -->|skip| junction0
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
class node1,node5,node8 terminal;
class node3,node6,node9 production;
class junction0,junction2,junction4,junction7 junction;
```

## function_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type_parameters"]
junction2((+))
node3(["("])
junction4((+))
node5["parameter_list"]
junction6((+))
node7([")"])
junction8((+))
node9(["=>"])
node10["type"]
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
class node3,node7,node9 terminal;
class node1,node5,node10 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## constructor_type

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
node5["type_parameters"]
junction6((+))
node7(["("])
junction8((+))
node9["parameter_list"]
junction10((+))
node11([")"])
junction12((+))
node13(["=>"])
node14["type"]
junction15((+))
node16(["new"])
junction17((+))
node18["type_parameters"]
junction19((+))
node20(["("])
junction21((+))
node22["parameter_list"]
junction23((+))
node24([")"])
junction25((+))
node26(["=>"])
node27["type"]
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
junction10 --> node13
node13 --> junction12
junction12 --> node14
node14 --> endNode
startNode --> node16
node16 --> junction15
junction15 -->|skip| junction17
junction15 --> node18
node18 --> junction17
junction17 --> node20
node20 --> junction19
junction19 -->|skip| junction21
junction19 --> node22
node22 --> junction21
junction21 --> node24
node24 --> junction23
junction23 --> node26
node26 --> junction25
junction25 --> node27
node27 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node7,node11,node13,node16,node20,node24,node26 terminal;
class node5,node9,node14,node18,node22,node27 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction15,junction17,junction19,junction21,junction23,junction25 junction;
```

## type_query

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["typeof"])
node2["type_query_expression"]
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

## type_query_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["entity_name"]
junction1((+))
node2["entity_name"]
junction3((+))
node4(["."])
junction5((+))
node6(["import"])
junction7((+))
node8(["("])
junction9((+))
node10["string_literal"]
node11([")"])
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction3 --> node6
node6 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node10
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
class node4,node6,node8,node11 terminal;
class node0,node2,node10 production;
class junction1,junction3,junction5,junction7,junction9 junction;
```

## type_operator

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["keyof"])
node2["postfix_type"]
junction3((+))
node4(["unique"])
node5["postfix_type"]
junction6((+))
node7(["readonly"])
node8["postfix_type"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
startNode --> node4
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
class node1,node4,node7 terminal;
class node2,node5,node8 production;
class junction0,junction3,junction6 junction;
```

## postfix_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["primary_type"]
node1["array_type"]
node2["type_reference"]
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

## infer_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["infer"])
junction2((+))
node3["binding_identifier"]
node4["constraint"]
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

## mapped_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
node3["readonly_modifier"]
junction4((+))
node5["mapped_type_clause"]
junction6((+))
node7["question_modifier"]
junction8((+))
node9["as_clause"]
junction10((+))
node11["type"]
junction12((+))
node13([";"])
node14(["}"])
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
junction6 -->|skip| junction8
junction6 --> node9
node9 --> junction8
junction8 -->|skip| junction10
junction8 --> node11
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
class node1,node13,node14 terminal;
class node3,node5,node7,node9,node11 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12 junction;
```

## mapped_type_clause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
node3["binding_identifier"]
junction4((+))
node5(["in"])
junction6((+))
node7["type"]
node8(["]"])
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
class node1,node5,node8 terminal;
class node3,node7 production;
class junction0,junction2,junction4,junction6 junction;
```

## readonly_modifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["readonly"])
junction1((+))
node2(["+"])
node3(["readonly"])
junction4((+))
node5(["-"])
node6(["readonly"])
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node3
node3 --> endNode
startNode --> node5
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
class node0,node2,node3,node5,node6 terminal;
class junction1,junction4 junction;
```

## question_modifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["?"])
junction1((+))
node2(["+"])
node3(["?"])
junction4((+))
node5(["-"])
node6(["?"])
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node3
node3 --> endNode
startNode --> node5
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
class node0,node2,node3,node5,node6 terminal;
class junction1,junction4 junction;
```

## as_clause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["as"])
node2["type"]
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

## template_literal_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["`"])
junction2((+))
node3["template_literal_head"]
junction4((+))
node5["type"]
junction6((+))
junction7((+))
junction8((+))
junction9((+))
node10["template_literal_middle"]
node11["type"]
junction12((+))
node13["template_literal_tail"]
node14(["`"])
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
junction6 --> node13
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
class node1,node14 terminal;
class node3,node5,node10,node11,node13 production;
class junction0,junction2,junction4,junction6,junction7,junction8,junction9,junction12 junction;
```

## template_literal_head

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["`"])
junction2((+))
node3["template_characters"]
node4(["${"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## template_literal_middle

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["}"])
junction2((+))
node3["template_characters"]
node4(["${"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## template_literal_tail

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["}"])
junction2((+))
node3["template_characters"]
node4(["`"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## TemplateHead

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["template_literal_head"]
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

## TemplateMiddle

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["template_literal_middle"]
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

## TemplateTail

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["template_literal_tail"]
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

## template_characters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["template_character"]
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

## TemplateCharacters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["template_characters"]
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

## template_character

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["any source character permitted in a template span"]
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

## import_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["import"])
junction2((+))
node3(["("])
junction4((+))
node5["type"]
junction6((+))
node7([")"])
junction8((+))
junction9((+))
node10(["."])
node11["identifier"]
node12["type_arguments"]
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
junction9 --> node11
node11 --> junction8
junction8 -->|skip| endNode
junction8 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node7,node10 terminal;
class node5,node11,node12 production;
class junction0,junction2,junction4,junction6,junction8,junction9 junction;
```

## import_type_attributes

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["with"])
junction2((+))
node3(["{"])
junction4((+))
node5["import_type_attribute_entries"]
node6(["}"])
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
class node1,node3,node6 terminal;
class node5 production;
class junction0,junction2,junction4 junction;
```

## import_type_attribute_entries

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["import_type_attribute_list"]
node2([","])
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

## import_type_attribute_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["import_type_attribute"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["import_type_attribute"]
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

## import_type_attribute

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["import_type_attribute_name"]
junction2((+))
node3([":"])
node4["string_literal"]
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

## import_type_attribute_name

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier"]
node1["string_literal"]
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

## const_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["const"])
node2["type"]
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

## literal_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["numeric_literal"]
node1["string_literal"]
node2["boolean_literal"]
node3(["null"])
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
class node3 terminal;
class node0,node1,node2 production;
```

## this_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["this"])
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

## property_signature

[Source production](./Experimental.ebnf)

```text
3. Members and signatures
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["readonly"])
junction2((+))
node3["property_name"]
junction4((+))
node5(["?"])
node6["type_annotation"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 -->|skip| endNode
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

## get_signature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["get"])
junction2((+))
node3["property_name"]
junction4((+))
node5["type_parameters"]
junction6((+))
node7(["("])
junction8((+))
node9["parameter_list"]
junction10((+))
node11([")"])
node12["return_type_annotation"]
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
class node1,node7,node11 terminal;
class node3,node5,node9,node12 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## set_signature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["set"])
junction2((+))
node3["property_name"]
junction4((+))
node5["type_parameters"]
junction6((+))
node7(["("])
junction8((+))
node9["parameter_list"]
junction10((+))
node11([")"])
node12["return_type_annotation"]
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
class node1,node7,node11 terminal;
class node3,node5,node9,node12 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## call_signature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type_parameters"]
junction2((+))
node3(["("])
junction4((+))
node5["parameter_list"]
junction6((+))
node7([")"])
node8["return_type_annotation"]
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
class node3,node7 terminal;
class node1,node5,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## construct_signature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["new"])
junction2((+))
node3["type_parameters"]
junction4((+))
node5(["("])
junction6((+))
node7["parameter_list"]
junction8((+))
node9([")"])
node10["return_type_annotation"]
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
class node1,node5,node9 terminal;
class node3,node7,node10 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## index_signature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["readonly"])
junction2((+))
node3(["["])
junction4((+))
node5["binding_identifier"]
junction6((+))
node7([":"])
junction8((+))
node9(["string"])
node10(["number"])
node11(["symbol"])
junction12((+))
node13(["]"])
node14["type_annotation"]
startNode -->|skip| junction0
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
junction6 --> node10
node10 --> junction8
junction6 --> node11
node11 --> junction8
junction8 --> node13
node13 --> junction12
junction12 -->|skip| endNode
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
class node1,node3,node7,node9,node10,node11,node13 terminal;
class node5,node14 production;
class junction0,junction2,junction4,junction6,junction8,junction12 junction;
```

## method_signature

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["property_name"]
junction2((+))
node3(["?"])
junction4((+))
node5["type_parameters"]
junction6((+))
node7(["("])
junction8((+))
node9["parameter_list"]
junction10((+))
node11([")"])
node12["return_type_annotation"]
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
junction6 -->|skip| junction8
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
class node3,node7,node11 terminal;
class node1,node5,node9,node12 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## type_annotation

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1([":"])
node2["type"]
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

## return_type_annotation

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1([":"])
node2["return_type"]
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

## type_predicate

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["asserts"])
node2["binding_identifier"]
junction3((+))
node4(["asserts"])
junction5((+))
node6["binding_identifier"]
junction7((+))
node8(["is"])
node9["type"]
junction10((+))
node11["binding_identifier"]
junction12((+))
node13(["is"])
node14["type"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
startNode --> node4
node4 --> junction3
junction3 --> node6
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
class node1,node4,node8,node13 terminal;
class node2,node6,node9,node11,node14 production;
class junction0,junction3,junction5,junction7,junction10,junction12 junction;
```

## return_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["type"]
node1["type_predicate"]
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

## parameter_list

[Source production](./Experimental.ebnf)

```text
4. Parameters
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["required_parameter_list"]
node1["optional_parameter_list"]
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

## required_parameter_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["required_parameter"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["required_parameter"]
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

## required_parameter

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decorator_list"]
junction2((+))
node3["parameter_modifier"]
junction4((+))
node5["binding_identifier_or_pattern"]
junction6((+))
node7(["?"])
junction8((+))
node9["type_annotation"]
node10["initializer"]
startNode -->|skip| junction0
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
junction6 -->|skip| junction8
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
class node7 terminal;
class node1,node3,node5,node9,node10 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## binding_identifier_or_pattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["binding_identifier"]
node1["binding_pattern"]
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

## optional_parameter_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["optional_parameter"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["optional_parameter"]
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

## optional_parameter

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decorator_list"]
junction2((+))
node3["parameter_modifier"]
junction4((+))
node5["binding_identifier"]
junction6((+))
node7(["?"])
node8["type_annotation"]
junction9((+))
node10["decorator_list"]
junction11((+))
node12["parameter_modifier"]
junction13((+))
node14["binding_identifier"]
junction15((+))
node16["type_annotation"]
node17["initializer"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 -->|skip| endNode
junction6 --> node8
node8 --> endNode
startNode -->|skip| junction9
startNode --> node10
node10 --> junction9
junction9 -->|skip| junction11
junction9 --> node12
node12 --> junction11
junction11 --> node14
node14 --> junction13
junction13 -->|skip| junction15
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
class node7 terminal;
class node1,node3,node5,node8,node10,node12,node14,node16,node17 production;
class junction0,junction2,junction4,junction6,junction9,junction11,junction13,junction15 junction;
```

## rest_parameter

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decorator_list"]
junction2((+))
node3["parameter_modifier"]
junction4((+))
node5(["..."])
junction6((+))
node7["binding_identifier"]
node8["type_annotation"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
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
class node5 terminal;
class node1,node3,node7,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## parameter_modifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["public"])
node1(["private"])
node2(["protected"])
node3(["readonly"])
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

## decorator_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decorator"]
junction2((+))
junction3((+))
node4["decorator"]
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

## decorator

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["@"])
node2["decorator_member_expression"]
junction3((+))
node4(["@"])
node5["decorator_call_expression"]
startNode --> node1
node1 --> junction0
junction0 --> node2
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
class node1,node4 terminal;
class node2,node5 production;
class junction0,junction3 junction;
```

## decorator_member_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier"]
junction1((+))
node2["decorator_member_expression"]
junction3((+))
node4(["."])
node5["identifier"]
junction6((+))
node7["decorator_member_expression"]
junction8((+))
node9(["["])
junction10((+))
node11["expression"]
node12(["]"])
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
class node4,node9,node12 terminal;
class node0,node2,node5,node7,node11 production;
class junction1,junction3,junction6,junction8,junction10 junction;
```

## decorator_call_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decorator_member_expression"]
node2["arguments"]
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

## type_alias_declaration

[Source production](./Experimental.ebnf)

```text
5. Declarations
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["type"])
junction2((+))
node3["binding_identifier"]
junction4((+))
node5["type_parameters"]
junction6((+))
node7(["="])
junction8((+))
node9["type"]
node10([";"])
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
class node1,node7,node10 terminal;
class node3,node5,node9 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## interface_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["interface"])
junction2((+))
node3["binding_identifier"]
junction4((+))
node5["type_parameters"]
junction6((+))
node7["interface_extends_clause"]
node8["object_type"]
startNode --> node1
node1 --> junction0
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

## interface_extends_clause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["extends"])
node2["heritage_clause"]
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

## heritage_clause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["heritage_expression_list"]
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

## heritage_expression_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["heritage_expression"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["heritage_expression"]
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

## heritage_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["type_reference"]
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

## enum_declaration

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
node5["binding_identifier"]
node6["enum_body"]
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
class node1,node3 terminal;
class node5,node6 production;
class junction0,junction2,junction4 junction;
```

## enum_body

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["enum_member_list"]
node5([","])
node6(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction2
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
class node1,node5,node6 terminal;
class node4 production;
class junction0,junction2,junction3 junction;
```

## enum_member_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["enum_member"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["enum_member"]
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

## enum_member

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["property_name"]
junction1((+))
node2["property_name"]
junction3((+))
node4(["="])
node5["enum_value"]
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

## enum_value

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["literal"]
node1["identifier"]
junction2((+))
node3["enum_value"]
junction4((+))
node5["binary_expression_operator"]
node6["enum_value"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node3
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
class node0,node1,node3,node5,node6 production;
class junction2,junction4 junction;
```

## binary_expression_operator

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["|"])
node1(["&"])
node2(["^"])
node3(["<<"])
node4([">>"])
node5([">>>"])
node6(["+"])
node7(["-"])
node8(["*"])
node9(["/"])
node10(["%"])
node11(["**"])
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

## namespace_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["namespace"])
junction2((+))
node3["identifier_path"]
junction4((+))
node5(["{"])
junction6((+))
node7["namespace_body"]
node8(["}"])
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
class node1,node5,node8 terminal;
class node3,node7 production;
class junction0,junction2,junction4,junction6 junction;
```

## identifier_path

[Source production](./Experimental.ebnf)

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

## namespace_body

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["namespace_element"]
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

## namespace_element

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["declaration"]
node1["export_namespace_element"]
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

## export_namespace_element

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["export"])
node2["namespace_element"]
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

## import_alias_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["import"])
junction2((+))
node3["binding_identifier"]
junction4((+))
node5(["="])
junction6((+))
node7["entity_name"]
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
class node1,node5,node8 terminal;
class node3,node7 production;
class junction0,junction2,junction4,junction6 junction;
```

## entity_name

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier"]
junction1((+))
node2["entity_name"]
junction3((+))
node4(["."])
node5["identifier"]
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

## export_assignment

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["export"])
junction2((+))
node3(["="])
junction4((+))
node5["expression"]
node6([";"])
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

## import_require_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["import"])
junction2((+))
node3["binding_identifier"]
junction4((+))
node5(["="])
junction6((+))
node7(["require"])
junction8((+))
node9(["("])
junction10((+))
node11["string_literal"]
junction12((+))
node13([")"])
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
junction8 --> node11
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
class node1,node5,node7,node9,node13,node14 terminal;
class node3,node11 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12 junction;
```

## ambient_declaration

[Source production](./Experimental.ebnf)

```text
6. Ambient declarations
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["declare"])
node2["declaration"]
node3["ambient_module_declaration"]
node4["ambient_global_declaration"]
startNode --> node1
node1 --> junction0
junction0 --> node2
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
class node1 terminal;
class node2,node3,node4 production;
class junction0 junction;
```

## ambient_module_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["declare"])
junction2((+))
node3(["module"])
junction4((+))
node5["string_literal"]
node6["identifier"]
junction7((+))
node8(["{"])
junction9((+))
node10["namespace_body"]
node11(["}"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction2 --> node6
node6 --> junction4
junction4 --> node8
node8 --> junction7
junction7 --> node10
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
class node1,node3,node8,node11 terminal;
class node5,node6,node10 production;
class junction0,junction2,junction4,junction7,junction9 junction;
```

## ambient_global_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["declare"])
junction2((+))
node3(["global"])
junction4((+))
node5(["{"])
junction6((+))
node7["namespace_body"]
node8(["}"])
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
class node1,node3,node5,node8 terminal;
class node7 production;
class junction0,junction2,junction4,junction6 junction;
```

## ts_member_expression

[Source production](./Experimental.ebnf)

```text
7. Modified ECMAScript syntax
```

```text
These alternatives add TypeScript syntax to ECMAScript productions.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["member_expression"]
junction2((+))
node3["no_line_terminator_here"]
node4(["!"])
junction5((+))
node6["member_expression"]
junction7((+))
node8["type_arguments"]
junction9((+))
node10["no_line_terminator_here"]
node11["template_literal"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
startNode --> node6
node6 --> junction5
junction5 --> node8
node8 --> junction7
junction7 -->|skip| junction9
junction7 --> node10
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
class node4 terminal;
class node3,node10 pseudo;
class node1,node6,node8,node11 production;
class junction0,junction2,junction5,junction7,junction9 junction;
```

## ts_relational_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["relational_expression"]
junction2((+))
node3["no_line_terminator_here"]
junction4((+))
node5(["as"])
node6["type"]
junction7((+))
node8["relational_expression"]
junction9((+))
node10["no_line_terminator_here"]
junction11((+))
node12(["satisfies"])
node13["type"]
junction14((+))
node15["relational_expression"]
junction16((+))
node17["no_line_terminator_here"]
junction18((+))
node19(["as"])
node20["const_type"]
junction21((+))
node22["relational_expression"]
junction23((+))
node24["no_line_terminator_here"]
junction25((+))
node26(["satisfies"])
node27["const_type"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
startNode --> node8
node8 --> junction7
junction7 -->|skip| junction9
junction7 --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 --> node13
node13 --> endNode
startNode --> node15
node15 --> junction14
junction14 -->|skip| junction16
junction14 --> node17
node17 --> junction16
junction16 --> node19
node19 --> junction18
junction18 --> node20
node20 --> endNode
startNode --> node22
node22 --> junction21
junction21 -->|skip| junction23
junction21 --> node24
node24 --> junction23
junction23 --> node26
node26 --> junction25
junction25 --> node27
node27 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5,node12,node19,node26 terminal;
class node3,node10,node17,node24 pseudo;
class node1,node6,node8,node13,node15,node20,node22,node27 production;
class junction0,junction2,junction4,junction7,junction9,junction11,junction14,junction16,junction18,junction21,junction23,junction25 junction;
```

## ts_type_assertion

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["<"])
junction2((+))
node3["type"]
junction4((+))
node5([">"])
node6["unary_expression"]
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

## ts_lexical_binding

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding_identifier"]
junction2((+))
node3["no_line_terminator_here"]
junction4((+))
node5(["!"])
junction6((+))
node7["type_annotation"]
node8["initializer"]
junction9((+))
node10["binding_identifier"]
junction11((+))
node12["type_annotation"]
node13["initializer"]
junction14((+))
node15["binding_pattern"]
junction16((+))
node17["type_annotation"]
node18["initializer"]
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
junction6 -->|skip| endNode
junction6 --> node8
node8 --> endNode
startNode --> node10
node10 --> junction9
junction9 -->|skip| junction11
junction9 --> node12
node12 --> junction11
junction11 -->|skip| endNode
junction11 --> node13
node13 --> endNode
startNode --> node15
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
class node5 terminal;
class node3 pseudo;
class node1,node7,node8,node10,node12,node13,node15,node17,node18 production;
class junction0,junction2,junction4,junction6,junction9,junction11,junction14,junction16 junction;
```

## ts_variable_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["ts_lexical_binding"]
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

## ts_catch_parameter

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding_identifier"]
node2["type_annotation"]
junction3((+))
node4["binding_pattern"]
node5["type_annotation"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node2
node2 --> endNode
startNode --> node4
node4 --> junction3
junction3 -->|skip| endNode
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
class node1,node2,node4,node5 production;
class junction0,junction3 junction;
```

## ts_function_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["function"])
junction2((+))
node3["type_parameters"]
junction4((+))
node5["binding_identifier"]
junction6((+))
node7(["("])
junction8((+))
node9["parameter_list"]
junction10((+))
node11([")"])
junction12((+))
node13["return_type_annotation"]
node14["function_body"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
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
junction10 -->|skip| junction12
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
class node1,node7,node11 terminal;
class node3,node5,node9,node13,node14 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12 junction;
```

## ts_arrow_function

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type_parameters"]
junction2((+))
node3(["("])
junction4((+))
node5["parameter_list"]
junction6((+))
node7([")"])
junction8((+))
node9["return_type_annotation"]
junction10((+))
node11(["=>"])
node12["concise_body"]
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

## type_argument_call_follow

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["("])
node1["no_substitution_template"]
node2["template_head"]
node3["a token that cannot start an expression or is a binary operator"]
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
class node0 terminal;
class node3 pseudo;
class node1,node2 production;
```

## identifier

[Source production](./Experimental.ebnf)

```text
8. External grammar dependencies
```

```text
This section fills the ECMAScript references used above with the core
ECMA-262 ES2027 grammar forms. It is a deliberately readable subset:
lexical character classes and static-semantic restrictions are represented
by dedicated terminal/pseudo-terminal productions rather than copied
Unicode character-set definitions.

Baseline: easrng/typescript-grammar/grammar/baseline.json
ECMA-262 commit: 828d35d00f8584c4a0fbcac7742b57c7b959c3f3
```

```text
8.1 Lexical names and binding names
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["IdentifierName"]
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

## identifier_name

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["identifier_start"]
junction2((+))
junction3((+))
node4["identifier_part"]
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

## IdentifierName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_name"]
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

## identifier_start

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Unicode ID_Start or escaped identifier start character"]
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

## identifier_part

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["Unicode ID_Continue or escaped identifier part character"]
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

## binding_identifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier"]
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

## BindingIdentifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["binding_identifier"]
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

## identifier_reference

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier"]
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

## IdentifierReference

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_reference"]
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

## binding_pattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["array_binding_pattern"]
node1["object_binding_pattern"]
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

## BindingPattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["binding_pattern"]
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

## array_binding_pattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
junction3((+))
node4["binding_element_list"]
junction5((+))
node6([","])
node7["elision"]
junction8((+))
node9["binding_rest_element"]
node10(["]"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction2
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction2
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
class node1,node6,node10 terminal;
class node4,node7,node9 production;
class junction0,junction2,junction3,junction5,junction8 junction;
```

## object_binding_pattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["binding_property_list"]
junction5((+))
node6([","])
node7["binding_rest_property"]
node8(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction5
junction3 --> node6
node6 --> junction5
junction5 -->|skip| junction2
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
class node1,node6,node8 terminal;
class node4,node7 production;
class junction0,junction2,junction3,junction5 junction;
```

## binding_element_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding_element"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["binding_element"]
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

## binding_element

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding_pattern"]
node2["initializer"]
junction3((+))
node4["binding_identifier"]
node5["initializer"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node2
node2 --> endNode
startNode --> node4
node4 --> junction3
junction3 -->|skip| endNode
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
class node1,node2,node4,node5 production;
class junction0,junction3 junction;
```

## binding_property_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding_property"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["binding_property"]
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

## binding_property

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["property_name"]
junction2((+))
node3([":"])
node4["binding_element"]
junction5((+))
node6["binding_identifier"]
node7["initializer"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
startNode --> node6
node6 --> junction5
junction5 -->|skip| endNode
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

## binding_rest_element

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
node2["binding_identifier"]
junction3((+))
node4(["..."])
node5["binding_pattern"]
startNode --> node1
node1 --> junction0
junction0 --> node2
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
class node1,node4 terminal;
class node2,node5 production;
class junction0,junction3 junction;
```

## binding_rest_property

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
node2["binding_identifier"]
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

## elision

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2([","])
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
class node2 terminal;
class junction0,junction1 junction;
```

## property_name

[Source production](./Experimental.ebnf)

```text
8.2 Property and literal names
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_name"]
node1["string_literal"]
node2["numeric_literal"]
node3["computed_property_name"]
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

## PropertyName

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["property_name"]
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

## computed_property_name

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
node3["assignment_expression"]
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

## literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["boolean_literal"]
node1["null_literal"]
node2["numeric_literal"]
node3["string_literal"]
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

## Literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["literal"]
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

## boolean_literal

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

## null_literal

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

## numeric_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["decimal_literal"]
node1["binary_integer_literal"]
node2["octal_integer_literal"]
node3["hexadecimal_integer_literal"]
node4["bigint_literal"]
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

## NumericLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["numeric_literal"]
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

## decimal_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["decimal numeric literal with optional decimal fraction/exponent"]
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

## binary_integer_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["0b"])
node2["one or more binary digits"]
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
class node2 pseudo;
class junction0 junction;
```

## octal_integer_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["0o"])
node2["one or more octal digits"]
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
class node2 pseudo;
class junction0 junction;
```

## hexadecimal_integer_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["0x"])
node2["one or more hexadecimal digits"]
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
class node2 pseudo;
class junction0 junction;
```

## bigint_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["numeric_literal"]
node2(["n"])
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

## string_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#quot;"])
junction2((+))
node3["double_string_characters"]
node4(["#quot;"])
junction5((+))
node6(["'"])
junction7((+))
node8["single_string_characters"]
node9(["'"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
startNode --> node6
node6 --> junction5
junction5 -->|skip| junction7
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
class node1,node4,node6,node9 terminal;
class node3,node8 production;
class junction0,junction2,junction5,junction7 junction;
```

## StringLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["string_literal"]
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

## double_string_characters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["DoubleStringCharacters"]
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

## single_string_characters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["SingleStringCharacters"]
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

## template_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["no_substitution_template"]
node1["substitution_template"]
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

## TemplateLiteral

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["template_literal"]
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

## no_substitution_template

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["`"])
junction2((+))
node3["template_characters"]
node4(["`"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## template_head

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["`"])
junction2((+))
node3["template_characters"]
node4(["${"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## substitution_template

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["template_head"]
junction2((+))
node3["expression"]
junction4((+))
node5["template_middle"]
junction6((+))
node7["expression"]
node8["template_tail"]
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
class node1,node3,node5,node7,node8 production;
class junction0,junction2,junction4,junction6 junction;
```

## template_middle

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["}"])
junction2((+))
node3["template_characters"]
node4(["${"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## template_tail

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["}"])
junction2((+))
node3["template_characters"]
node4(["`"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## expression

[Source production](./Experimental.ebnf)

```text
8.3 Expressions
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["assignment_expression"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["assignment_expression"]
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

## Expression

[Source production](./Experimental.ebnf)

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

## assignment_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["conditional_expression"]
junction1((+))
node2["left_hand_side_expression"]
junction3((+))
node4["assignment_operator"]
node5["assignment_expression"]
node6["arrow_function"]
node7["yield_expression"]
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
class node0,node2,node4,node5,node6,node7 production;
class junction1,junction3 junction;
```

## AssignmentExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["assignment_expression"]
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

## initializer

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["="])
node2["assignment_expression"]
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

## Initializer

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["initializer"]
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

## conditional_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["short_circuit_expression"]
junction2((+))
node3(["?"])
junction4((+))
node5["assignment_expression"]
junction6((+))
node7([":"])
node8["assignment_expression"]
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

## short_circuit_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["coalesce_expression"]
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

## coalesce_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["logical_or_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["??"])
node6["logical_or_expression"]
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

## logical_or_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["logical_and_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["||"])
node6["logical_and_expression"]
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

## logical_and_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["bitwise_or_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["&&"])
node6["bitwise_or_expression"]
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

## bitwise_or_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["bitwise_xor_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["|"])
node6["bitwise_xor_expression"]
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

## bitwise_xor_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["bitwise_and_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["^"])
node6["bitwise_and_expression"]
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

## bitwise_and_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["equality_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["&"])
node6["equality_expression"]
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

## equality_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["relational_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["=="])
node6(["!="])
node7(["==="])
node8(["!=="])
node9["relational_expression"]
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

## relational_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["shift_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["<"])
node6([">"])
node7(["<="])
node8([">="])
node9(["instanceof"])
node10(["in"])
node11["shift_expression"]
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
junction2 --> node9
node9 --> junction4
junction2 --> node10
node10 --> junction4
junction4 --> node11
node11 --> junction3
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
class node5,node6,node7,node8,node9,node10 terminal;
class node1,node11 production;
class junction0,junction2,junction3,junction4 junction;
```

## shift_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["additive_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["<<"])
node6([">>"])
node7([">>>"])
node8["additive_expression"]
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

## additive_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["multiplicative_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["+"])
node6(["-"])
node7["multiplicative_expression"]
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

## multiplicative_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["exponentiation_expression"]
junction2((+))
junction3((+))
junction4((+))
node5(["*"])
node6(["/"])
node7(["%"])
node8["exponentiation_expression"]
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

## exponentiation_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["unary_expression"]
junction2((+))
node3(["**"])
node4["exponentiation_expression"]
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

## assignment_operator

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
node6(["-="])
node7(["<<="])
node8([">>="])
node9([">>>="])
node10(["&="])
node11(["^="])
node12(["|="])
node13(["**="])
node14(["&&="])
node15(["||="])
node16(["??="])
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
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12,node13,node14,node15,node16 terminal;
```

## yield_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["yield"])
junction2((+))
node3(["*"])
node4["assignment_expression"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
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
class node1,node3 terminal;
class node4 production;
class junction0,junction2 junction;
```

## arrow_function

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type_parameters"]
junction2((+))
node3["arrow_parameters"]
junction4((+))
node5["return_type_annotation"]
junction6((+))
node7["no_line_terminator_here"]
junction8((+))
node9(["=>"])
node10["concise_body"]
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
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
class node9 terminal;
class node7 pseudo;
class node1,node3,node5,node10 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## arrow_parameters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["binding_identifier"]
junction1((+))
node2(["("])
junction3((+))
node4["unique_formal_parameters"]
node5([")"])
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 -->|skip| junction3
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
class node2,node5 terminal;
class node0,node4 production;
class junction1,junction3 junction;
```

## concise_body

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["assignment_expression"]
junction1((+))
node2(["{"])
junction3((+))
node4["function_body"]
node5(["}"])
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 -->|skip| junction3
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
class node2,node5 terminal;
class node0,node4 production;
class junction1,junction3 junction;
```

## unary_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["update_expression"]
junction1((+))
node2(["delete"])
node3["unary_expression"]
junction4((+))
node5(["void"])
node6["unary_expression"]
junction7((+))
node8(["typeof"])
node9["unary_expression"]
junction10((+))
node11(["+"])
node12["unary_expression"]
junction13((+))
node14(["-"])
node15["unary_expression"]
junction16((+))
node17(["~"])
node18["unary_expression"]
junction19((+))
node20(["!"])
node21["unary_expression"]
junction22((+))
node23(["await"])
node24["unary_expression"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node3
node3 --> endNode
startNode --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
startNode --> node8
node8 --> junction7
junction7 --> node9
node9 --> endNode
startNode --> node11
node11 --> junction10
junction10 --> node12
node12 --> endNode
startNode --> node14
node14 --> junction13
junction13 --> node15
node15 --> endNode
startNode --> node17
node17 --> junction16
junction16 --> node18
node18 --> endNode
startNode --> node20
node20 --> junction19
junction19 --> node21
node21 --> endNode
startNode --> node23
node23 --> junction22
junction22 --> node24
node24 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node5,node8,node11,node14,node17,node20,node23 terminal;
class node0,node3,node6,node9,node12,node15,node18,node21,node24 production;
class junction1,junction4,junction7,junction10,junction13,junction16,junction19,junction22 junction;
```

## UnaryExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["unary_expression"]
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

## update_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["left_hand_side_expression"]
junction2((+))
node3["no_line_terminator_here"]
node4(["++"])
node5(["--"])
junction6((+))
node7(["++"])
node8(["--"])
node9["unary_expression"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
junction2 --> node5
node5 --> endNode
startNode --> node7
node7 --> junction6
startNode --> node8
node8 --> junction6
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
class node4,node5,node7,node8 terminal;
class node3 pseudo;
class node1,node9 production;
class junction0,junction2,junction6 junction;
```

## left_hand_side_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["new_expression"]
node1["call_expression"]
node2["optional_expression"]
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

## LeftHandSideExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["left_hand_side_expression"]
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

## new_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["new"])
junction2((+))
node3["member_expression"]
node4["arguments"]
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

## member_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["primary_expression"]
junction1((+))
node2["member_expression"]
junction3((+))
node4(["["])
junction5((+))
node6["expression"]
node7(["]"])
junction8((+))
node9["member_expression"]
junction10((+))
node11(["."])
node12["identifier_name"]
junction13((+))
node14["member_expression"]
junction15((+))
node16(["."])
node17["private_identifier"]
junction18((+))
node19["member_expression"]
node20["template_literal"]
junction21((+))
node22(["new"])
junction23((+))
node24["member_expression"]
node25["arguments"]
junction26((+))
node27["member_expression"]
junction28((+))
node29["no_line_terminator_here"]
node30(["!"])
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> endNode
startNode --> node9
node9 --> junction8
junction8 --> node11
node11 --> junction10
junction10 --> node12
node12 --> endNode
startNode --> node14
node14 --> junction13
junction13 --> node16
node16 --> junction15
junction15 --> node17
node17 --> endNode
startNode --> node19
node19 --> junction18
junction18 --> node20
node20 --> endNode
startNode --> node22
node22 --> junction21
junction21 --> node24
node24 --> junction23
junction23 -->|skip| endNode
junction23 --> node25
node25 --> endNode
startNode --> node27
node27 --> junction26
junction26 -->|skip| junction28
junction26 --> node29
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
class node4,node7,node11,node16,node22,node30 terminal;
class node29 pseudo;
class node0,node2,node6,node9,node12,node14,node17,node19,node20,node24,node25,node27 production;
class junction1,junction3,junction5,junction8,junction10,junction13,junction15,junction18,junction21,junction23,junction26,junction28 junction;
```

## MemberExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["member_expression"]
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

## primary_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["this"])
node1["identifier_reference"]
node2["literal"]
node3["array_literal"]
node4["object_literal"]
node5["function_expression"]
node6["class_expression"]
node7["template_literal"]
node8["regular_expression_literal"]
junction9((+))
node10(["("])
junction11((+))
node12["expression"]
node13([")"])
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
startNode --> node10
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
class node0,node10,node13 terminal;
class node1,node2,node3,node4,node5,node6,node7,node8,node12 production;
class junction9,junction11 junction;
```

## PrimaryExpression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["primary_expression"]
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

## call_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["member_expression"]
node2["arguments"]
junction3((+))
node4["call_expression"]
node5["arguments"]
junction6((+))
node7["call_expression"]
junction8((+))
node9(["["])
junction10((+))
node11["expression"]
node12(["]"])
junction13((+))
node14["call_expression"]
junction15((+))
node16(["."])
node17["identifier_name"]
junction18((+))
node19["call_expression"]
junction20((+))
node21(["."])
node22["private_identifier"]
junction23((+))
node24["call_expression"]
node25["template_literal"]
junction26((+))
node27(["super"])
node28["arguments"]
junction29((+))
node30(["import"])
junction31((+))
node32(["("])
junction33((+))
node34["assignment_expression"]
junction35((+))
node36([","])
node37([")"])
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
startNode --> node4
node4 --> junction3
junction3 --> node5
node5 --> endNode
startNode --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node11
node11 --> junction10
junction10 --> node12
node12 --> endNode
startNode --> node14
node14 --> junction13
junction13 --> node16
node16 --> junction15
junction15 --> node17
node17 --> endNode
startNode --> node19
node19 --> junction18
junction18 --> node21
node21 --> junction20
junction20 --> node22
node22 --> endNode
startNode --> node24
node24 --> junction23
junction23 --> node25
node25 --> endNode
startNode --> node27
node27 --> junction26
junction26 --> node28
node28 --> endNode
startNode --> node30
node30 --> junction29
junction29 --> node32
node32 --> junction31
junction31 --> node34
node34 --> junction33
junction33 -->|skip| junction35
junction33 --> node36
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
class node9,node12,node16,node21,node27,node30,node32,node36,node37 terminal;
class node1,node2,node4,node5,node7,node11,node14,node17,node19,node22,node24,node25,node28,node34 production;
class junction0,junction3,junction6,junction8,junction10,junction13,junction15,junction18,junction20,junction23,junction26,junction29,junction31,junction33,junction35 junction;
```

## optional_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["?."])
node2["arguments"]
junction3((+))
node4(["?."])
node5["identifier_name"]
junction6((+))
node7(["?."])
junction8((+))
node9(["["])
junction10((+))
node11["expression"]
node12(["]"])
junction13((+))
node14["optional_expression"]
junction15((+))
node16(["?"])
node17["arguments"]
junction18((+))
node19["optional_expression"]
junction20((+))
node21(["?"])
junction22((+))
node23(["."])
node24["identifier_name"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
startNode --> node4
node4 --> junction3
junction3 --> node5
node5 --> endNode
startNode --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node11
node11 --> junction10
junction10 --> node12
node12 --> endNode
startNode --> node14
node14 --> junction13
junction13 --> node16
node16 --> junction15
junction15 --> node17
node17 --> endNode
startNode --> node19
node19 --> junction18
junction18 --> node21
node21 --> junction20
junction20 --> node23
node23 --> junction22
junction22 --> node24
node24 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4,node7,node9,node12,node16,node21,node23 terminal;
class node2,node5,node11,node14,node17,node19,node24 production;
class junction0,junction3,junction6,junction8,junction10,junction13,junction15,junction18,junction20,junction22 junction;
```

## private_identifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#"])
node2["identifier_name"]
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

## regular_expression_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["/"])
junction2((+))
node3["regular-expression body"]
junction4((+))
node5(["/"])
junction6((+))
junction7((+))
node8["identifier_part"]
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
class node3 pseudo;
class node8 production;
class junction0,junction2,junction4,junction6,junction7 junction;
```

## array_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
junction3((+))
node4["element_list"]
junction5((+))
node6([","])
node7["elision"]
node8(["]"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction5
junction3 --> node6
node6 --> junction5
junction5 -->|skip| junction2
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
class node1,node6,node8 terminal;
class node4,node7 production;
class junction0,junction2,junction3,junction5 junction;
```

## element_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["assignment_expression"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["assignment_expression"]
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

## object_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["property_definition_list"]
node5([","])
node6(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction2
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
class node1,node5,node6 terminal;
class node4 production;
class junction0,junction2,junction3 junction;
```

## property_definition_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["property_definition"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["property_definition"]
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

## property_definition

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["property_name"]
junction2((+))
node3([":"])
node4["assignment_expression"]
junction5((+))
node6(["..."])
node7["assignment_expression"]
node8["method_definition"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node3
node3 --> junction2
junction2 --> node4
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
class node3,node6 terminal;
class node1,node4,node7,node8 production;
class junction0,junction2,junction5 junction;
```

## arguments

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
junction3((+))
node4["argument_list"]
node5([","])
node6([")"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction2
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
class node1,node5,node6 terminal;
class node4 production;
class junction0,junction2,junction3 junction;
```

## Arguments

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["arguments"]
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

## argument_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["assignment_expression"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["assignment_expression"]
junction7((+))
node8(["..."])
node9["assignment_expression"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction4 --> node8
node8 --> junction7
junction7 --> node9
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
class node5,node8 terminal;
class node1,node6,node9 production;
class junction0,junction2,junction3,junction4,junction7 junction;
```

## import_call_arguments

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
node3["assignment_expression"]
junction4((+))
junction5((+))
node6([","])
node7["assignment_expression"]
junction8((+))
node9([","])
node10([")"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction4
junction4 -->|skip| junction8
junction4 --> node9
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
class node1,node6,node9,node10 terminal;
class node3,node7 production;
class junction0,junction2,junction4,junction5,junction8 junction;
```

## ImportCallArguments

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["import_call_arguments"]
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

## typescript_source_file

[Source production](./Experimental.ebnf)

```text
8.4 Functions and declarations
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["hashbang_comment"]
junction2((+))
junction3((+))
junction4((+))
node5["module_item"]
node6["end of input"]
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

## hashbang_comment

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["#!"])
junction2((+))
node3["hashbang comment text"]
node4["line terminator"]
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
class node1 terminal;
class node3,node4 pseudo;
class junction0,junction2 junction;
```

## module_item

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["import_declaration"]
node1["export_declaration"]
node2["statement_list_item"]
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

## import_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["import"])
junction2((+))
node3["import_clause"]
junction4((+))
node5["from_clause"]
junction6((+))
node7["with_clause"]
node8([";"])
junction9((+))
node10(["import"])
junction11((+))
node12["module_specifier"]
junction13((+))
node14["with_clause"]
node15([";"])
junction16((+))
node17(["import"])
junction18((+))
node19(["defer"])
junction20((+))
node21["namespace_import"]
junction22((+))
node23["from_clause"]
junction24((+))
node25["with_clause"]
node26([";"])
junction27((+))
node28(["import"])
junction29((+))
node30(["type"])
junction31((+))
node32["import_clause"]
junction33((+))
node34["from_clause"]
junction35((+))
node36["with_clause"]
node37([";"])
junction38((+))
node39(["import"])
junction40((+))
node41(["source"])
junction42((+))
node43["imported_binding"]
junction44((+))
node45["from_clause"]
junction46((+))
node47["with_clause"]
node48([";"])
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
startNode --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 -->|skip| junction13
junction11 --> node14
node14 --> junction13
junction13 --> node15
node15 --> endNode
startNode --> node17
node17 --> junction16
junction16 --> node19
node19 --> junction18
junction18 --> node21
node21 --> junction20
junction20 --> node23
node23 --> junction22
junction22 -->|skip| junction24
junction22 --> node25
node25 --> junction24
junction24 --> node26
node26 --> endNode
startNode --> node28
node28 --> junction27
junction27 --> node30
node30 --> junction29
junction29 --> node32
node32 --> junction31
junction31 --> node34
node34 --> junction33
junction33 -->|skip| junction35
junction33 --> node36
node36 --> junction35
junction35 --> node37
node37 --> endNode
startNode --> node39
node39 --> junction38
junction38 --> node41
node41 --> junction40
junction40 --> node43
node43 --> junction42
junction42 --> node45
node45 --> junction44
junction44 -->|skip| junction46
junction44 --> node47
node47 --> junction46
junction46 --> node48
node48 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node8,node10,node15,node17,node19,node26,node28,node30,node37,node39,node41,node48 terminal;
class node3,node5,node7,node12,node14,node21,node23,node25,node32,node34,node36,node43,node45,node47 production;
class junction0,junction2,junction4,junction6,junction9,junction11,junction13,junction16,junction18,junction20,junction22,junction24,junction27,junction29,junction31,junction33,junction35,junction38,junction40,junction42,junction44,junction46 junction;
```

## import_clause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["imported_default_binding"]
junction1((+))
node2["imported_default_binding"]
junction3((+))
node4([","])
node5["namespace_import"]
junction6((+))
node7["imported_default_binding"]
junction8((+))
node9([","])
node10["named_imports"]
node11["namespace_import"]
node12["named_imports"]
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
junction6 --> node9
node9 --> junction8
junction8 --> node10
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
class node4,node9 terminal;
class node0,node2,node5,node7,node10,node11,node12 production;
class junction1,junction3,junction6,junction8 junction;
```

## imported_default_binding

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["imported_binding"]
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

## imported_binding

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["binding_identifier"]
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

## namespace_import

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["*"])
junction2((+))
node3(["as"])
node4["imported_binding"]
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

## named_imports

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["imports_list"]
node5([","])
node6(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction2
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
class node1,node5,node6 terminal;
class node4 production;
class junction0,junction2,junction3 junction;
```

## imports_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["import_specifier"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["import_specifier"]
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

## import_specifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["imported_binding"]
junction1((+))
node2["module_export_name"]
junction3((+))
node4(["as"])
node5["imported_binding"]
junction6((+))
node7(["type"])
node8["imported_binding"]
junction9((+))
node10(["type"])
junction11((+))
node12["module_export_name"]
junction13((+))
node14(["as"])
node15["imported_binding"]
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
startNode --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 --> node14
node14 --> junction13
junction13 --> node15
node15 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node4,node7,node10,node14 terminal;
class node0,node2,node5,node8,node12,node15 production;
class junction1,junction3,junction6,junction9,junction11,junction13 junction;
```

## from_clause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["from"])
node2["module_specifier"]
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

## module_specifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["string_literal"]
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

## export_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["export"])
junction2((+))
node3["export_from_clause"]
junction4((+))
node5["from_clause"]
junction6((+))
node7["with_clause"]
node8([";"])
junction9((+))
node10(["export"])
junction11((+))
node12["named_exports"]
node13([";"])
junction14((+))
node15(["export"])
node16["variable_statement"]
junction17((+))
node18(["export"])
node19["declaration"]
junction20((+))
node21(["export"])
junction22((+))
node23(["default"])
node24["class_declaration"]
junction25((+))
node26(["export"])
junction27((+))
node28(["default"])
node29["function_declaration"]
junction30((+))
node31(["export"])
junction32((+))
node33(["default"])
junction34((+))
node35["assignment_expression"]
node36([";"])
junction37((+))
node38(["export"])
junction39((+))
node40(["default"])
node41["interface_declaration"]
junction42((+))
node43(["export"])
junction44((+))
node45(["type"])
junction46((+))
node47["export_from_clause"]
junction48((+))
node49["from_clause"]
junction50((+))
node51["with_clause"]
node52([";"])
junction53((+))
node54(["export"])
junction55((+))
node56(["type"])
junction57((+))
node58["named_exports"]
node59([";"])
junction60((+))
node61(["export"])
junction62((+))
node63(["as"])
junction64((+))
node65(["namespace"])
junction66((+))
node67["identifier"]
node68([";"])
junction69((+))
node70(["export"])
node71["ambient_declaration"]
junction72((+))
node73(["export"])
node74["namespace_declaration"]
junction75((+))
node76(["export"])
node77["import_alias_declaration"]
junction78((+))
node79(["export"])
node80["import_require_declaration"]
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
startNode --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 --> node13
node13 --> endNode
startNode --> node15
node15 --> junction14
junction14 --> node16
node16 --> endNode
startNode --> node18
node18 --> junction17
junction17 --> node19
node19 --> endNode
startNode --> node21
node21 --> junction20
junction20 --> node23
node23 --> junction22
junction22 --> node24
node24 --> endNode
startNode --> node26
node26 --> junction25
junction25 --> node28
node28 --> junction27
junction27 --> node29
node29 --> endNode
startNode --> node31
node31 --> junction30
junction30 --> node33
node33 --> junction32
junction32 --> node35
node35 --> junction34
junction34 --> node36
node36 --> endNode
startNode --> node38
node38 --> junction37
junction37 --> node40
node40 --> junction39
junction39 --> node41
node41 --> endNode
startNode --> node43
node43 --> junction42
junction42 --> node45
node45 --> junction44
junction44 --> node47
node47 --> junction46
junction46 --> node49
node49 --> junction48
junction48 -->|skip| junction50
junction48 --> node51
node51 --> junction50
junction50 --> node52
node52 --> endNode
startNode --> node54
node54 --> junction53
junction53 --> node56
node56 --> junction55
junction55 --> node58
node58 --> junction57
junction57 --> node59
node59 --> endNode
startNode --> node61
node61 --> junction60
junction60 --> node63
node63 --> junction62
junction62 --> node65
node65 --> junction64
junction64 --> node67
node67 --> junction66
junction66 --> node68
node68 --> endNode
startNode --> node70
node70 --> junction69
junction69 --> node71
node71 --> endNode
startNode --> node73
node73 --> junction72
junction72 --> node74
node74 --> endNode
startNode --> node76
node76 --> junction75
junction75 --> node77
node77 --> endNode
startNode --> node79
node79 --> junction78
junction78 --> node80
node80 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node8,node10,node13,node15,node18,node21,node23,node26,node28,node31,node33,node36,node38,node40,node43,node45,node52,node54,node56,node59,node61,node63,node65,node68,node70,node73,node76,node79 terminal;
class node3,node5,node7,node12,node16,node19,node24,node29,node35,node41,node47,node49,node51,node58,node67,node71,node74,node77,node80 production;
class junction0,junction2,junction4,junction6,junction9,junction11,junction14,junction17,junction20,junction22,junction25,junction27,junction30,junction32,junction34,junction37,junction39,junction42,junction44,junction46,junction48,junction50,junction53,junction55,junction57,junction60,junction62,junction64,junction66,junction69,junction72,junction75,junction78 junction;
```

## export_from_clause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["named_exports"]
node1(["*"])
junction2((+))
node3(["*"])
junction4((+))
node5(["as"])
node6["module_export_name"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node3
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
class node1,node3,node5 terminal;
class node0,node6 production;
class junction2,junction4 junction;
```

## named_exports

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["exports_list"]
node5([","])
node6(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction2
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
class node1,node5,node6 terminal;
class node4 production;
class junction0,junction2,junction3 junction;
```

## exports_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["export_specifier"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["export_specifier"]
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

## export_specifier

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["module_export_name"]
junction1((+))
node2["module_export_name"]
junction3((+))
node4(["as"])
node5["module_export_name"]
junction6((+))
node7(["type"])
node8["module_export_name"]
junction9((+))
node10(["type"])
junction11((+))
node12["module_export_name"]
junction13((+))
node14(["as"])
node15["module_export_name"]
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
startNode --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 --> node14
node14 --> junction13
junction13 --> node15
node15 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node4,node7,node10,node14 terminal;
class node0,node2,node5,node8,node12,node15 production;
class junction1,junction3,junction6,junction9,junction11,junction13 junction;
```

## module_export_name

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_name"]
node1["string_literal"]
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

## with_clause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["with"])
junction2((+))
node3(["{"])
junction4((+))
junction5((+))
node6["with_entries"]
node7([","])
node8(["}"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node6
node6 --> junction5
junction5 -->|skip| junction4
junction5 --> node7
node7 --> junction4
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
class node1,node3,node7,node8 terminal;
class node6 production;
class junction0,junction2,junction4,junction5 junction;
```

## with_entries

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["with_entry"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["with_entry"]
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

## with_entry

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["attribute_key"]
junction2((+))
node3([":"])
node4["string_literal"]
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

## attribute_key

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_name"]
node1["string_literal"]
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

## formal_parameters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["formal_parameter_list"]
node2([","])
startNode -->|skip| endNode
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

## FormalParameters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["formal_parameters"]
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

## formal_parameter_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["formal_parameter"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["formal_parameter"]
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

## formal_parameter

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["binding_element"]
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

## unique_formal_parameters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["formal_parameters"]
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

## function_body

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2["statement_list_item"]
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

## FunctionBody

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["function_body"]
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

## statement_list_item

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["statement"]
node1["declaration"]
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

## statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["block"]
node1["variable_statement"]
node2["expression_statement"]
node3["if_statement"]
node4["iteration_statement"]
node5["continue_statement"]
node6["break_statement"]
node7["return_statement"]
node8["with_statement"]
node9["labelled_statement"]
node10["switch_statement"]
node11["throw_statement"]
node12["try_statement"]
node13["debugger_statement"]
node14["empty_statement"]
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node9,node10,node11,node12,node13,node14 production;
```

## block

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["statement_list_item"]
junction5((+))
junction6((+))
node7["statement_list_item"]
node8(["}"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|zero| junction2
junction3 --> junction5
junction5 --> node7
node7 --> junction6
junction6 -->|repeat| junction5
junction6 --> junction2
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
class node1,node8 terminal;
class node4,node7 production;
class junction0,junction2,junction3,junction5,junction6 junction;
```

## variable_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["var"])
junction2((+))
node3["variable_declaration_list"]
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

## variable_declaration_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["variable_declaration"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["variable_declaration"]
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

## variable_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding_identifier"]
junction2((+))
node3["type_annotation"]
node4["initializer"]
junction5((+))
node6["binding_pattern"]
junction7((+))
node8["type_annotation"]
node9["initializer"]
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
junction5 -->|skip| junction7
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
class node1,node3,node4,node6,node8,node9 production;
class junction0,junction2,junction5,junction7 junction;
```

## expression_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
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

## if_statement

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
node5["expression"]
junction6((+))
node7([")"])
junction8((+))
node9["statement"]
junction10((+))
node11(["else"])
node12["statement"]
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

## iteration_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["do"])
junction2((+))
node3["statement"]
junction4((+))
node5(["while"])
junction6((+))
node7(["("])
junction8((+))
node9["expression"]
junction10((+))
node11([")"])
node12([";"])
junction13((+))
node14(["while"])
junction15((+))
node16(["("])
junction17((+))
node18["expression"]
junction19((+))
node20([")"])
node21["statement"]
junction22((+))
node23(["for"])
junction24((+))
node25(["("])
junction26((+))
node27["expression"]
node28["variable_statement"]
junction29((+))
node30([";"])
junction31((+))
node32["expression"]
junction33((+))
node34([";"])
junction35((+))
node36["expression"]
junction37((+))
node38([")"])
node39["statement"]
junction40((+))
node41(["for"])
junction42((+))
node43(["("])
junction44((+))
node45(["let"])
node46(["const"])
node47(["var"])
junction48((+))
node49["binding_identifier"]
junction50((+))
node51["type_annotation"]
junction52((+))
node53(["of"])
junction54((+))
node55["expression"]
junction56((+))
node57([")"])
node58["statement"]
junction59((+))
node60(["for"])
junction61((+))
node62(["("])
junction63((+))
node64(["let"])
node65(["const"])
node66(["var"])
junction67((+))
node68["binding_identifier"]
junction69((+))
node70["type_annotation"]
junction71((+))
node72(["in"])
junction73((+))
node74["expression"]
junction75((+))
node76([")"])
node77["statement"]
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
startNode --> node14
node14 --> junction13
junction13 --> node16
node16 --> junction15
junction15 --> node18
node18 --> junction17
junction17 --> node20
node20 --> junction19
junction19 --> node21
node21 --> endNode
startNode --> node23
node23 --> junction22
junction22 --> node25
node25 --> junction24
junction24 -->|skip| junction26
junction24 --> node27
node27 --> junction26
junction24 --> node28
node28 --> junction26
junction26 --> node30
node30 --> junction29
junction29 -->|skip| junction31
junction29 --> node32
node32 --> junction31
junction31 --> node34
node34 --> junction33
junction33 -->|skip| junction35
junction33 --> node36
node36 --> junction35
junction35 --> node38
node38 --> junction37
junction37 --> node39
node39 --> endNode
startNode --> node41
node41 --> junction40
junction40 --> node43
node43 --> junction42
junction42 --> node45
node45 --> junction44
junction42 --> node46
node46 --> junction44
junction42 --> node47
node47 --> junction44
junction44 --> node49
node49 --> junction48
junction48 -->|skip| junction50
junction48 --> node51
node51 --> junction50
junction50 --> node53
node53 --> junction52
junction52 --> node55
node55 --> junction54
junction54 --> node57
node57 --> junction56
junction56 --> node58
node58 --> endNode
startNode --> node60
node60 --> junction59
junction59 --> node62
node62 --> junction61
junction61 --> node64
node64 --> junction63
junction61 --> node65
node65 --> junction63
junction61 --> node66
node66 --> junction63
junction63 --> node68
node68 --> junction67
junction67 -->|skip| junction69
junction67 --> node70
node70 --> junction69
junction69 --> node72
node72 --> junction71
junction71 --> node74
node74 --> junction73
junction73 --> node76
node76 --> junction75
junction75 --> node77
node77 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node7,node11,node12,node14,node16,node20,node23,node25,node30,node34,node38,node41,node43,node45,node46,node47,node53,node57,node60,node62,node64,node65,node66,node72,node76 terminal;
class node3,node9,node18,node21,node27,node28,node32,node36,node39,node49,node51,node55,node58,node68,node70,node74,node77 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction13,junction15,junction17,junction19,junction22,junction24,junction26,junction29,junction31,junction33,junction35,junction37,junction40,junction42,junction44,junction48,junction50,junction52,junction54,junction56,junction59,junction61,junction63,junction67,junction69,junction71,junction73,junction75 junction;
```

## continue_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["continue"])
junction2((+))
node3["identifier_name"]
node4([";"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## break_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["break"])
junction2((+))
node3["identifier_name"]
node4([";"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## return_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["return"])
junction2((+))
node3["expression"]
node4([";"])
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
class node1,node4 terminal;
class node3 production;
class junction0,junction2 junction;
```

## with_statement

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
node5["expression"]
junction6((+))
node7([")"])
node8["statement"]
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

## labelled_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["identifier_name"]
junction2((+))
node3([":"])
node4["statement"]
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

## switch_statement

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
node5["expression"]
junction6((+))
node7([")"])
junction8((+))
node9(["{"])
junction10((+))
junction11((+))
junction12((+))
node13["case_clause"]
junction14((+))
node15["default_clause"]
junction16((+))
junction17((+))
junction18((+))
node19["case_clause"]
node20(["}"])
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
junction10 -->|skip| junction14
junction10 --> node15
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
class node1,node3,node7,node9,node20 terminal;
class node5,node13,node15,node19 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction11,junction12,junction14,junction16,junction17,junction18 junction;
```

## case_clause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["case"])
junction2((+))
node3["expression"]
junction4((+))
node5([":"])
junction6((+))
node7["statement_list_item"]
junction8((+))
junction9((+))
node10["statement_list_item"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 -->|skip| endNode
junction4 --> node7
node7 --> junction6
junction6 -->|zero| endNode
junction6 --> junction8
junction8 --> node10
node10 --> junction9
junction9 -->|repeat| junction8
junction9 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5 terminal;
class node3,node7,node10 production;
class junction0,junction2,junction4,junction6,junction8,junction9 junction;
```

## default_clause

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
node5["statement_list_item"]
junction6((+))
junction7((+))
node8["statement_list_item"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| endNode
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
class node1,node3 terminal;
class node5,node8 production;
class junction0,junction2,junction4,junction6,junction7 junction;
```

## throw_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["throw"])
junction2((+))
node3["no_line_terminator_here"]
junction4((+))
node5["expression"]
node6([";"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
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
class node1,node6 terminal;
class node3 pseudo;
class node5 production;
class junction0,junction2,junction4 junction;
```

## try_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["try"])
junction2((+))
node3["block"]
junction4((+))
node5["catch_clause"]
junction6((+))
junction7((+))
junction8((+))
node9["catch_clause"]
node10["finally_clause"]
node11["finally_clause"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 -->|zero| junction6
junction4 --> junction7
junction7 --> node9
node9 --> junction8
junction8 -->|repeat| junction7
junction8 --> junction6
junction6 -->|skip| endNode
junction6 --> node10
node10 --> endNode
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
class node1 terminal;
class node3,node5,node9,node10,node11 production;
class junction0,junction2,junction4,junction6,junction7,junction8 junction;
```

## catch_clause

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
node6["ts_catch_parameter"]
node7([")"])
node8["block"]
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

## finally_clause

[Source production](./Experimental.ebnf)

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

## debugger_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["debugger"])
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
class node1,node2 terminal;
class junction0 junction;
```

## empty_statement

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

## function_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["function"])
junction2((+))
node3["binding_identifier"]
junction4((+))
node5["type_parameters"]
junction6((+))
node7(["("])
junction8((+))
node9["parameter_list"]
junction10((+))
node11([")"])
junction12((+))
node13["return_type_annotation"]
junction14((+))
node15(["{"])
junction16((+))
node17["function_body"]
node18(["}"])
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
junction8 --> node11
node11 --> junction10
junction10 -->|skip| junction12
junction10 --> node13
node13 --> junction12
junction12 --> node15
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
class node1,node7,node11,node15,node18 terminal;
class node3,node5,node9,node13,node17 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction14,junction16 junction;
```

## function_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["function"])
junction2((+))
node3["binding_identifier"]
junction4((+))
node5["type_parameters"]
junction6((+))
node7(["("])
junction8((+))
node9["parameter_list"]
junction10((+))
node11([")"])
junction12((+))
node13["return_type_annotation"]
junction14((+))
node15(["{"])
junction16((+))
node17["function_body"]
node18(["}"])
junction19((+))
node20(["function"])
junction21((+))
node22["type_parameters"]
junction23((+))
node24(["("])
junction25((+))
node26["parameter_list"]
junction27((+))
node28([")"])
junction29((+))
node30["return_type_annotation"]
junction31((+))
node32(["{"])
junction33((+))
node34["function_body"]
node35(["}"])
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
junction14 -->|skip| junction16
junction14 --> node17
node17 --> junction16
junction16 --> node18
node18 --> endNode
startNode --> node20
node20 --> junction19
junction19 -->|skip| junction21
junction19 --> node22
node22 --> junction21
junction21 --> node24
node24 --> junction23
junction23 -->|skip| junction25
junction23 --> node26
node26 --> junction25
junction25 --> node28
node28 --> junction27
junction27 -->|skip| junction29
junction27 --> node30
node30 --> junction29
junction29 --> node32
node32 --> junction31
junction31 -->|skip| junction33
junction31 --> node34
node34 --> junction33
junction33 --> node35
node35 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node7,node11,node15,node18,node20,node24,node28,node32,node35 terminal;
class node3,node5,node9,node13,node17,node22,node26,node30,node34 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction14,junction16,junction19,junction21,junction23,junction25,junction27,junction29,junction31,junction33 junction;
```

## FunctionDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["function_declaration"]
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

## declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["function_declaration"]
node1["class_declaration"]
node2["lexical_declaration"]
node3["type_alias_declaration"]
node4["interface_declaration"]
node5["enum_declaration"]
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

## lexical_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["let"])
node2(["const"])
node3(["using"])
junction4((+))
node5(["await"])
node6(["using"])
junction7((+))
node8["binding_list"]
node9([";"])
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
startNode --> node3
node3 --> junction0
startNode --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction0
junction0 --> node8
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
class node1,node2,node3,node5,node6,node9 terminal;
class node8 production;
class junction0,junction4,junction7 junction;
```

## LexicalDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["lexical_declaration"]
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

## binding_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["ts_lexical_binding"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["ts_lexical_binding"]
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

## class_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decorator_list"]
junction2((+))
node3(["abstract"])
junction4((+))
node5(["class"])
junction6((+))
node7["binding_identifier"]
junction8((+))
node9["type_parameters"]
junction10((+))
node11["class_heritage"]
junction12((+))
node13(["{"])
junction14((+))
node15["class_element_list"]
node16(["}"])
startNode -->|skip| junction0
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
class node3,node5,node13,node16 terminal;
class node1,node7,node9,node11,node15 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction14 junction;
```

## ClassDeclaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["class_declaration"]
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

## class_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["class"])
junction2((+))
node3["binding_identifier"]
junction4((+))
node5["type_parameters"]
junction6((+))
node7["class_heritage"]
junction8((+))
node9(["{"])
junction10((+))
node11["class_element_list"]
node12(["}"])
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
class node1,node9,node12 terminal;
class node3,node5,node7,node11 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
```

## class_heritage

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2(["extends"])
node3["left_hand_side_expression"]
junction4((+))
node5(["implements"])
node6["heritage_expression_list"]
startNode -->|skip| junction0
startNode --> node2
node2 --> junction1
junction1 --> node3
node3 --> junction0
junction0 -->|skip| endNode
junction0 --> node5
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
class node2,node5 terminal;
class node3,node6 production;
class junction0,junction1,junction4 junction;
```

## class_element_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["class_element"]
junction2((+))
junction3((+))
node4["class_element"]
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

## class_element

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["public"])
node2(["private"])
node3(["protected"])
node4(["readonly"])
node5(["abstract"])
node6["field_definition"]
node7["method_definition"]
node8["index_member_declaration"]
junction9((+))
node10(["constructor"])
junction11((+))
node12(["("])
junction13((+))
node14["parameter_list"]
junction15((+))
node16([")"])
junction17((+))
node18(["{"])
junction19((+))
node20["function_body"]
node21(["}"])
node22([";"])
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
startNode --> node3
node3 --> junction0
startNode --> node4
node4 --> junction0
startNode --> node5
node5 --> junction0
junction0 --> node6
node6 --> endNode
junction0 --> node7
node7 --> endNode
junction0 --> node8
node8 --> endNode
junction0 --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 -->|skip| junction13
junction11 --> node14
node14 --> junction13
junction13 --> node16
node16 --> junction15
junction15 --> node18
node18 --> junction17
junction17 -->|skip| junction19
junction17 --> node20
node20 --> junction19
junction19 --> node21
node21 --> endNode
junction0 --> node22
node22 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node3,node4,node5,node10,node12,node16,node18,node21,node22 terminal;
class node6,node7,node8,node14,node20 production;
class junction0,junction9,junction11,junction13,junction15,junction17,junction19 junction;
```

## ClassElement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["class_element"]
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

## field_definition

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["property_name"]
junction2((+))
node3["type_annotation"]
junction4((+))
node5["initializer"]
node6([";"])
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 -->|skip| endNode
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
class node6 terminal;
class node1,node3,node5 production;
class junction0,junction2,junction4 junction;
```

## method_definition

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["*"])
junction2((+))
node3["property_name"]
junction4((+))
node5(["?"])
junction6((+))
node7["type_parameters"]
junction8((+))
node9(["("])
junction10((+))
node11["parameter_list"]
junction12((+))
node13([")"])
junction14((+))
node15["return_type_annotation"]
junction16((+))
node17(["{"])
junction18((+))
node19["function_body"]
node20(["}"])
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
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
junction10 --> node13
node13 --> junction12
junction12 -->|skip| junction14
junction12 --> node15
node15 --> junction14
junction14 --> node17
node17 --> junction16
junction16 -->|skip| junction18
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
class node1,node5,node9,node13,node17,node20 terminal;
class node3,node7,node11,node15,node19 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction14,junction16,junction18 junction;
```

## index_member_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["readonly"])
junction2((+))
node3(["["])
junction4((+))
node5["binding_identifier"]
junction6((+))
node7([":"])
junction8((+))
node9(["string"])
node10(["number"])
node11(["symbol"])
junction12((+))
node13(["]"])
junction14((+))
node15["type_annotation"]
node16([";"])
startNode -->|skip| junction0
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
junction6 --> node10
node10 --> junction8
junction6 --> node11
node11 --> junction8
junction8 --> node13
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
class node1,node3,node7,node9,node10,node11,node13,node16 terminal;
class node5,node15 production;
class junction0,junction2,junction4,junction6,junction8,junction12,junction14 junction;
```
