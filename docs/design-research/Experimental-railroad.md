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



## Production index (294)

- [`additive_expression`](#additive_expression)
- [`ambient_declaration`](#ambient_declaration)
- [`ambient_global_declaration`](#ambient_global_declaration)
- [`ambient_module_declaration`](#ambient_module_declaration)
- [`argument_list`](#argument_list)
- [`arguments`](#arguments)
- [`array_assignment_pattern`](#array_assignment_pattern)
- [`array_binding_pattern`](#array_binding_pattern)
- [`array_literal`](#array_literal)
- [`array_type`](#array_type)
- [`arrow_function`](#arrow_function)
- [`arrow_parameters`](#arrow_parameters)
- [`as_clause`](#as_clause)
- [`assignment_element`](#assignment_element)
- [`assignment_element_list`](#assignment_element_list)
- [`assignment_expression`](#assignment_expression)
- [`assignment_operator`](#assignment_operator)
- [`assignment_pattern`](#assignment_pattern)
- [`assignment_property`](#assignment_property)
- [`assignment_property_list`](#assignment_property_list)
- [`assignment_rest_element`](#assignment_rest_element)
- [`assignment_rest_property`](#assignment_rest_property)
- [`attribute_key`](#attribute_key)
- [`auto_accessor_definition`](#auto_accessor_definition)
- [`bigint_literal`](#bigint_literal)
- [`binary_digit`](#binary_digit)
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
- [`class_member_modifiers`](#class_member_modifiers)
- [`class_method_signature`](#class_method_signature)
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
- [`decimal_digit`](#decimal_digit)
- [`decimal_digits`](#decimal_digits)
- [`decimal_integer_literal`](#decimal_integer_literal)
- [`decimal_literal`](#decimal_literal)
- [`declaration`](#declaration)
- [`decorator`](#decorator)
- [`decorator_call_expression`](#decorator_call_expression)
- [`decorator_list`](#decorator_list)
- [`decorator_member_expression`](#decorator_member_expression)
- [`default_clause`](#default_clause)
- [`default_type`](#default_type)
- [`double_string_character`](#double_string_character)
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
- [`exponent_part`](#exponent_part)
- [`exponentiation_expression`](#exponentiation_expression)
- [`export_assignment`](#export_assignment)
- [`export_declaration`](#export_declaration)
- [`export_from_clause`](#export_from_clause)
- [`export_namespace_element`](#export_namespace_element)
- [`export_specifier`](#export_specifier)
- [`exports_list`](#exports_list)
- [`expression`](#expression)
- [`expression_statement`](#expression_statement)
- [`field_definition`](#field_definition)
- [`finally_clause`](#finally_clause)
- [`for_in_or_of_binding`](#for_in_or_of_binding)
- [`for_using_binding`](#for_using_binding)
- [`for_using_binding_list`](#for_using_binding_list)
- [`formal_parameter`](#formal_parameter)
- [`formal_parameter_list`](#formal_parameter_list)
- [`formal_parameters`](#formal_parameters)
- [`from_clause`](#from_clause)
- [`function_body`](#function_body)
- [`function_declaration`](#function_declaration)
- [`function_expression`](#function_expression)
- [`function_type`](#function_type)
- [`get_signature`](#get_signature)
- [`getter_definition_tail`](#getter_definition_tail)
- [`hashbang_comment`](#hashbang_comment)
- [`heritage_clause`](#heritage_clause)
- [`heritage_expression`](#heritage_expression)
- [`heritage_expression_list`](#heritage_expression_list)
- [`hexadecimal_digit`](#hexadecimal_digit)
- [`hexadecimal_integer_literal`](#hexadecimal_integer_literal)
- [`identifier`](#identifier)
- [`identifier_name`](#identifier_name)
- [`identifier_part`](#identifier_part)
- [`identifier_part_character`](#identifier_part_character)
- [`identifier_path`](#identifier_path)
- [`identifier_reference`](#identifier_reference)
- [`identifier_start`](#identifier_start)
- [`IdentifierName`](#IdentifierName)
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
- [`import_type_attributes`](#import_type_attributes)
- [`imported_binding`](#imported_binding)
- [`imported_default_binding`](#imported_default_binding)
- [`imports_list`](#imports_list)
- [`index_member_declaration`](#index_member_declaration)
- [`index_signature`](#index_signature)
- [`indexed_access_type`](#indexed_access_type)
- [`infer_type`](#infer_type)
- [`initialized_binding`](#initialized_binding)
- [`initialized_binding_list`](#initialized_binding_list)
- [`initializer`](#initializer)
- [`interface_declaration`](#interface_declaration)
- [`interface_extends_clause`](#interface_extends_clause)
- [`intersection_or_primary_type`](#intersection_or_primary_type)
- [`intersection_type`](#intersection_type)
- [`iteration_statement`](#iteration_statement)
- [`keyword_type_name`](#keyword_type_name)
- [`labelled_statement`](#labelled_statement)
- [`left_hand_side_expression`](#left_hand_side_expression)
- [`lexical_declaration`](#lexical_declaration)
- [`line_continuation`](#line_continuation)
- [`literal`](#literal)
- [`literal_type`](#literal_type)
- [`logical_and_expression`](#logical_and_expression)
- [`logical_or_expression`](#logical_or_expression)
- [`mapped_type`](#mapped_type)
- [`mapped_type_clause`](#mapped_type_clause)
- [`member_expression`](#member_expression)
- [`method_definition`](#method_definition)
- [`method_definition_tail`](#method_definition_tail)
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
- [`non_zero_digit`](#non_zero_digit)
- [`null_literal`](#null_literal)
- [`numeric_literal`](#numeric_literal)
- [`object_assignment_pattern`](#object_assignment_pattern)
- [`object_binding_pattern`](#object_binding_pattern)
- [`object_literal`](#object_literal)
- [`object_type`](#object_type)
- [`octal_digit`](#octal_digit)
- [`octal_integer_literal`](#octal_integer_literal)
- [`optional_chain`](#optional_chain)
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
- [`private_identifier`](#private_identifier)
- [`private_method_definition`](#private_method_definition)
- [`property_definition`](#property_definition)
- [`property_definition_list`](#property_definition_list)
- [`property_name`](#property_name)
- [`property_signature`](#property_signature)
- [`question_modifier`](#question_modifier)
- [`readonly_modifier`](#readonly_modifier)
- [`regular_expression_backslash_sequence`](#regular_expression_backslash_sequence)
- [`regular_expression_character`](#regular_expression_character)
- [`regular_expression_class`](#regular_expression_class)
- [`regular_expression_class_character`](#regular_expression_class_character)
- [`regular_expression_first_character`](#regular_expression_first_character)
- [`regular_expression_literal`](#regular_expression_literal)
- [`relational_expression`](#relational_expression)
- [`required_parameter`](#required_parameter)
- [`required_parameter_list`](#required_parameter_list)
- [`rest_parameter`](#rest_parameter)
- [`return_statement`](#return_statement)
- [`return_type`](#return_type)
- [`return_type_annotation`](#return_type_annotation)
- [`semicolon`](#semicolon)
- [`set_signature`](#set_signature)
- [`setter_definition_tail`](#setter_definition_tail)
- [`shift_expression`](#shift_expression)
- [`short_circuit_expression`](#short_circuit_expression)
- [`single_string_character`](#single_string_character)
- [`single_string_characters`](#single_string_characters)
- [`spread_element`](#spread_element)
- [`statement`](#statement)
- [`statement_list_item`](#statement_list_item)
- [`string_escape_sequence`](#string_escape_sequence)
- [`string_literal`](#string_literal)
- [`substitution_template`](#substitution_template)
- [`switch_statement`](#switch_statement)
- [`template_character`](#template_character)
- [`template_characters`](#template_characters)
- [`template_escape_sequence`](#template_escape_sequence)
- [`template_head`](#template_head)
- [`template_literal`](#template_literal)
- [`template_literal_head`](#template_literal_head)
- [`template_literal_middle`](#template_literal_middle)
- [`template_literal_tail`](#template_literal_tail)
- [`template_literal_type`](#template_literal_type)
- [`template_middle`](#template_middle)
- [`template_tail`](#template_tail)
- [`this_type`](#this_type)
- [`throw_statement`](#throw_statement)
- [`try_statement`](#try_statement)
- [`ts_catch_parameter`](#ts_catch_parameter)
- [`ts_lexical_binding`](#ts_lexical_binding)
- [`ts_type_assertion`](#ts_type_assertion)
- [`tuple_element_label`](#tuple_element_label)
- [`tuple_element_type`](#tuple_element_type)
- [`tuple_element_types`](#tuple_element_types)
- [`tuple_type`](#tuple_type)
- [`type`](#type)
- [`type_alias_declaration`](#type_alias_declaration)
- [`type_annotation`](#type_annotation)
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
- [`unicode_escape_sequence`](#unicode_escape_sequence)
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
This incomplete draft describes selected TypeScript-specific syntax and
ECMAScript forms, using the TypeScript 7.1 / ECMA-262 ES2027 draft as a
reference. It is not a complete grammar or static-semantic specification.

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
node3["type_argument_list"]
junction4((+))
node5([","])
node6([">"])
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
class node1,node5,node6 terminal;
class node3 production;
class junction0,junction2,junction4 junction;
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

```text
A line terminator separates members only where the preceding member can
end. A multiline comment containing a line terminator also counts.
```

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
node7["line terminator between type members"]
node8["type_member"]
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
class node5,node6 terminal;
class node7 pseudo;
class node1,node8 production;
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
node8["tuple_element_label"]
junction9((+))
node10([":"])
node11["type"]
junction12((+))
node13["tuple_element_label"]
junction14((+))
node15(["?"])
junction16((+))
node17([":"])
node18["type"]
junction19((+))
node20(["..."])
junction21((+))
node22["tuple_element_label"]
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

## tuple_element_label

[Source production](./Experimental.ebnf)

```text
Tuple labels use identifier-name lookahead rather than binding identifiers.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["tuple element label is valid in the current context"]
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
class node1 pseudo;
class node2 production;
class junction0 junction;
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
node0["identifier_name"]
junction1((+))
node2(["import"])
junction3((+))
node4(["("])
junction5((+))
node6["type"]
junction7((+))
junction8((+))
node9([","])
node10["import_type_attributes"]
node11([")"])
junction12((+))
node13["type_query_expression"]
junction14((+))
node15(["."])
node16["identifier_name"]
junction17((+))
node18["type_query_expression"]
junction19((+))
node20(["."])
node21["private_identifier"]
junction22((+))
node23["type_query_expression"]
junction24((+))
node25["no_line_terminator_here"]
node26["type_arguments"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction3 --> node6
node6 --> junction5
junction5 -->|skip| junction7
junction5 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 --> node11
node11 --> endNode
startNode --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 --> node16
node16 --> endNode
startNode --> node18
node18 --> junction17
junction17 --> node20
node20 --> junction19
junction19 --> node21
node21 --> endNode
startNode --> node23
node23 --> junction22
junction22 --> node25
node25 --> junction24
junction24 --> node26
node26 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node4,node9,node11,node15,node20 terminal;
class node25 pseudo;
class node0,node6,node10,node13,node16,node18,node21,node23,node26 production;
class junction1,junction3,junction5,junction7,junction8,junction12,junction14,junction17,junction19,junction22,junction24 junction;
```

## type_operator

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["keyof"])
node2["type_operator"]
junction3((+))
node4(["unique"])
node5["type_operator"]
junction6((+))
node7(["readonly"])
node8["type_operator"]
node9["infer_type"]
node10["postfix_type"]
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
class node1,node4,node7 terminal;
class node2,node5,node8,node9,node10 production;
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
node2["indexed_access_type"]
node3["type_reference"]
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

## indexed_access_type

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
class node5,node8 terminal;
class node3 pseudo;
class node1,node7 production;
class junction0,junction2,junction4,junction6 junction;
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
node3["mapped_type_clause"]
junction4((+))
node5["type_annotation"]
junction6((+))
node7([";"])
node8([","])
node9(["}"])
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
junction4 --> node8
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
class node1,node7,node8,node9 terminal;
class node3,node5 production;
class junction0,junction2,junction4,junction6 junction;
```

## mapped_type_clause

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["readonly_modifier"]
junction2((+))
node3(["["])
junction4((+))
node5["binding_identifier"]
junction6((+))
node7(["in"])
junction8((+))
node9["type"]
junction10((+))
node11["as_clause"]
junction12((+))
node13(["]"])
node14["question_modifier"]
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
junction8 -->|skip| junction10
junction8 --> node11
node11 --> junction10
junction10 --> node13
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
class node3,node7,node13 terminal;
class node1,node5,node9,node11,node14 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12 junction;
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
node0["no_substitution_template"]
junction1((+))
node2["template_literal_head"]
junction3((+))
node4["type"]
junction5((+))
junction6((+))
junction7((+))
junction8((+))
node9["template_literal_middle"]
node10["type"]
node11["template_literal_tail"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node4
node4 --> junction3
junction3 -->|zero| junction5
junction3 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction7
junction7 -->|repeat| junction6
junction7 --> junction5
junction5 --> node11
node11 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node2,node4,node9,node10,node11 production;
class junction1,junction3,junction5,junction6,junction7,junction8 junction;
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

## template_character

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["template source character"]
junction1((+))
node2(["$"])
node3["next code point is not opening brace"]
junction4((+))
node5(["\"])
node6["template_escape_sequence"]
junction7((+))
node8(["\"])
node9["NotEscapeSequence in a tagged template"]
node10["line_continuation"]
node11["LineTerminatorSequence"]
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
class node2,node5,node8 terminal;
class node0,node3,node9,node11 pseudo;
class node6,node10 production;
class junction1,junction4,junction7 junction;
```

## template_escape_sequence

[Source production](./Experimental.ebnf)

```text
A template source character excludes backtick, backslash, dollar and line
terminators. Tagged templates alone may contain a NotEscapeSequence; the
early errors in ECMA-262 distinguish them from untagged templates:
https://tc39.es/ecma262/multipage/ecmascript-language-lexical-grammar.html#sec-template-literal-lexical-components
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["'"])
node1(["#quot;"])
node2(["\"])
node3(["b"])
node4(["f"])
node5(["n"])
node6(["r"])
node7(["t"])
node8(["v"])
junction9((+))
node10(["0"])
node11["next code point is not a decimal digit"]
junction12((+))
node13(["x"])
junction14((+))
node15["hexadecimal_digit"]
node16["hexadecimal_digit"]
node17["unicode_escape_sequence"]
node18["non-escape character"]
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
junction9 --> node11
node11 --> endNode
startNode --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 --> node16
node16 --> endNode
startNode --> node17
node17 --> endNode
startNode --> node18
node18 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node10,node13 terminal;
class node11,node18 pseudo;
class node15,node16,node17 production;
class junction9,junction12,junction14 junction;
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
junction7((+))
node8([","])
node9["import_type_attributes"]
junction10((+))
node11([")"])
junction12((+))
junction13((+))
junction14((+))
junction15((+))
node16(["."])
node17["identifier_name"]
node18["type_arguments"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 --> node5
node5 --> junction4
junction4 -->|skip| junction6
junction4 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction6
junction6 --> node11
node11 --> junction10
junction10 -->|zero| junction12
junction10 --> junction13
junction13 --> node16
node16 --> junction15
junction15 --> node17
node17 --> junction14
junction14 -->|repeat| junction13
junction14 --> junction12
junction12 -->|skip| endNode
junction12 --> node18
node18 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node8,node11,node16 terminal;
class node5,node9,node17,node18 production;
class junction0,junction2,junction4,junction6,junction7,junction10,junction12,junction13,junction14,junction15 junction;
```

## import_type_attributes

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
node3(["with"])
junction4((+))
node5([":"])
junction6((+))
node7["import_type_attribute_entries"]
junction8((+))
node9([","])
node10(["}"])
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
class node1,node3,node5,node9,node10 terminal;
class node7 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## import_type_attribute_entries

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
junction3((+))
node4["import_type_attribute_list"]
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
node4["assignment_expression"]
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
node0(["const"])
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

## literal_type

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["-"])
node2["numeric_literal"]
node3["string_literal"]
node4["boolean_literal"]
node5(["null"])
startNode -->|skip| junction0
startNode --> node1
node1 --> junction0
junction0 --> node2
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
class node1,node5 terminal;
class node2,node3,node4 production;
class junction0 junction;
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

```text
TypeScript restricts index key types to permitted primitive and template
types, including applicable aliases and unions; generic and literal key
types require contextual validation.
```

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
node9["type"]
junction10((+))
node11(["]"])
node12["type_annotation"]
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
class node1,node3,node7,node11 terminal;
class node5,node9,node12 production;
class junction0,junction2,junction4,junction6,junction8,junction10 junction;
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
node3(["this"])
junction4((+))
node5(["asserts"])
junction6((+))
node7["binding_identifier"]
node8(["this"])
junction9((+))
node10(["is"])
node11["type"]
junction12((+))
node13["binding_identifier"]
node14(["this"])
junction15((+))
node16(["is"])
node17["type"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
junction0 --> node3
node3 --> endNode
startNode --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction4 --> node8
node8 --> junction6
junction6 --> node10
node10 --> junction9
junction9 --> node11
node11 --> endNode
startNode --> node13
node13 --> junction12
startNode --> node14
node14 --> junction12
junction12 --> node16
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
class node1,node3,node5,node8,node10,node14,node16 terminal;
class node2,node7,node11,node13,node17 production;
class junction0,junction4,junction6,junction9,junction12,junction15 junction;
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
junction0((+))
node1["required_parameter_list"]
junction2((+))
junction3((+))
node4([","])
node5["optional_parameter_list"]
node6([","])
junction7((+))
node8["optional_parameter_list"]
node9([","])
node10["rest_parameter"]
junction11((+))
node12["required_parameter_list"]
junction13((+))
junction14((+))
node15([","])
node16["optional_parameter_list"]
junction17((+))
node18([","])
node19["rest_parameter"]
junction20((+))
node21["optional_parameter_list"]
junction22((+))
node23([","])
node24["rest_parameter"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 --> node5
node5 --> junction2
junction2 -->|skip| endNode
junction2 --> node6
node6 --> endNode
startNode --> node8
node8 --> junction7
junction7 -->|skip| endNode
junction7 --> node9
node9 --> endNode
startNode --> node10
node10 --> endNode
startNode --> node12
node12 --> junction11
junction11 -->|skip| junction13
junction11 --> node15
node15 --> junction14
junction14 --> node16
node16 --> junction13
junction13 --> node18
node18 --> junction17
junction17 --> node19
node19 --> endNode
startNode --> node21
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
class node4,node6,node9,node15,node18,node23 terminal;
class node1,node5,node8,node10,node12,node16,node19,node21,node24 production;
class junction0,junction2,junction3,junction7,junction11,junction13,junction14,junction17,junction20,junction22 junction;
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

```text
A this parameter is restricted to the first parameter by TypeScript.
```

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
junction11((+))
node12(["this"])
node13["type_annotation"]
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
startNode --> node12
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
class node7,node12 terminal;
class node1,node3,node5,node9,node10,node13 production;
class junction0,junction2,junction4,junction6,junction8,junction11 junction;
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
node7["binding_identifier_or_pattern"]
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
junction0((+))
node1(["public"])
node2(["private"])
node3(["protected"])
junction4((+))
node5(["override"])
node6(["readonly"])
junction7((+))
node8(["override"])
node9(["readonly"])
node10(["readonly"])
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
startNode --> node3
node3 --> junction0
junction0 -->|skip| junction4
junction0 --> node5
node5 --> junction4
junction4 -->|skip| endNode
junction4 --> node6
node6 --> endNode
startNode --> node8
node8 --> junction7
junction7 -->|skip| endNode
junction7 --> node9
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
class node1,node2,node3,node5,node6,node8,node9,node10 terminal;
class junction0,junction4,junction7 junction;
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
junction6((+))
node7(["@"])
junction8((+))
node9(["("])
junction10((+))
node11["expression"]
node12([")"])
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
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4,node7,node9,node12 terminal;
class node2,node5,node11 production;
class junction0,junction3,junction6,junction8,junction10 junction;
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
node10["semicolon"]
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

```text
TypeScript additionally constrains enum initializer expressions by context.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["literal"]
node1["identifier"]
node2["assignment_expression"]
junction3((+))
node4["enum_value"]
junction5((+))
node6["binary_expression_operator"]
node7["enum_value"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node4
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
class node0,node1,node2,node4,node6,node7 production;
class junction3,junction5 junction;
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

```text
Ambient namespace bodies cannot contain executable statements.
```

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
node1["statement"]
node2["import_alias_declaration"]
node3["export_namespace_element"]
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

## export_namespace_element

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["export"])
node2["declaration"]
node3["variable_statement"]
node4["import_alias_declaration"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
junction0 --> node3
node3 --> endNode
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
class node1 terminal;
class node2,node3,node4 production;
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
node8["semicolon"]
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

## entity_name

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["namespace_name"]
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
node5["assignment_expression"]
node6["semicolon"]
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

## import_require_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["import"])
junction2((+))
node3(["type"])
junction4((+))
node5["binding_identifier"]
junction6((+))
node7(["="])
junction8((+))
node9(["require"])
junction10((+))
node11(["("])
junction12((+))
node13["string_literal"]
junction14((+))
node15([")"])
node16["semicolon"]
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
class node1,node3,node7,node9,node11,node15 terminal;
class node5,node13,node16 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction14 junction;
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
junction3((+))
node4(["declare"])
node5["variable_statement"]
node6["ambient_module_declaration"]
node7["ambient_global_declaration"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
startNode --> node4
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
class node1,node4 terminal;
class node2,node5,node6,node7 production;
class junction0,junction3 junction;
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
junction6((+))
node7(["{"])
junction8((+))
node9["namespace_body"]
node10(["}"])
node11["semicolon"]
junction12((+))
node13["identifier"]
junction14((+))
node15(["{"])
junction16((+))
node17["namespace_body"]
node18(["}"])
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
junction4 --> node11
node11 --> endNode
junction2 --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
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
class node1,node3,node7,node10,node15,node18 terminal;
class node5,node9,node11,node13,node17 production;
class junction0,junction2,junction4,junction6,junction8,junction12,junction14,junction16 junction;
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

## ts_type_assertion

[Source production](./Experimental.ebnf)

```text
7. Modified ECMAScript syntax
```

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
node0(["$"])
node1(["_"])
node2["Unicode ID_Start"]
junction3((+))
node4(["\"])
junction5((+))
node6["unicode_escape_sequence"]
node7["escaped code point is valid IdentifierStart"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node2
node2 --> endNode
startNode --> node4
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
class node0,node1,node4 terminal;
class node2,node7 pseudo;
class node6 production;
class junction3,junction5 junction;
```

## identifier_part

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["identifier_part_character"]
junction1((+))
node2(["\"])
junction3((+))
node4["unicode_escape_sequence"]
node5["escaped code point is valid IdentifierPart"]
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
class node2 terminal;
class node5 pseudo;
class node0,node4 production;
class junction1,junction3 junction;
```

## identifier_part_character

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["$"])
node1(["_"])
node2["Unicode ID_Continue"]
node3["Unicode U+200C"]
node4["Unicode U+200D"]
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
class node0,node1 terminal;
class node2,node3,node4 pseudo;
```

## binding_identifier

[Source production](./Experimental.ebnf)

```text
The predicate excludes reserved words after decoding identifier escapes and
applies the contextual await, yield and strict-mode binding restrictions.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding identifier is valid in the current context"]
node2["identifier"]
node3(["await"])
node4(["yield"])
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
junction0 --> node3
node3 --> endNode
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
class node3,node4 terminal;
class node1 pseudo;
class node2 production;
class junction0 junction;
```

## identifier_reference

[Source production](./Experimental.ebnf)

```text
Reference restrictions apply after decoding escapes; await and yield depend
on the surrounding syntactic context.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["identifier reference is valid in the current context"]
node2["identifier"]
node3(["await"])
node4(["yield"])
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
junction0 --> node3
node3 --> endNode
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
class node3,node4 terminal;
class node1 pseudo;
class node2 production;
class junction0 junction;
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

## array_binding_pattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
node3["elision"]
junction4((+))
node5["binding_rest_element"]
node6(["]"])
junction7((+))
node8(["["])
junction9((+))
node10["binding_element_list"]
junction11((+))
junction12((+))
node13([","])
junction14((+))
node15["elision"]
node16["binding_rest_element"]
node17(["]"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
startNode --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 -->|skip| junction11
junction9 --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 -->|skip| junction11
junction14 --> node16
node16 --> junction11
junction11 --> node17
node17 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6,node8,node13,node17 terminal;
class node3,node5,node10,node15,node16 production;
class junction0,junction2,junction4,junction7,junction9,junction11,junction12,junction14 junction;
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
node3["binding_rest_property"]
node4(["}"])
junction5((+))
node6(["{"])
junction7((+))
node8["binding_property_list"]
junction9((+))
junction10((+))
node11([","])
node12["binding_rest_property"]
node13(["}"])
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
junction7 --> node11
node11 --> junction10
junction10 -->|skip| junction9
junction10 --> node12
node12 --> junction9
junction9 --> node13
node13 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4,node6,node11,node13 terminal;
class node3,node8,node12 production;
class junction0,junction2,junction5,junction7,junction9,junction10 junction;
```

## binding_element_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["elision"]
junction2((+))
node3["binding_element"]
junction4((+))
junction5((+))
junction6((+))
node7([","])
junction8((+))
node9["elision"]
node10["binding_element"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|zero| endNode
junction2 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction5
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
class node7 terminal;
class node1,node3,node9,node10 production;
class junction0,junction2,junction4,junction5,junction6,junction8 junction;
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

## decimal_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decimal_integer_literal"]
junction2((+))
junction3((+))
node4(["."])
node5["decimal_digits"]
node6["exponent_part"]
junction7((+))
node8(["."])
junction9((+))
node10["decimal_digits"]
node11["exponent_part"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| junction2
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction2
junction3 --> node5
node5 --> junction2
junction2 -->|skip| endNode
junction2 --> node6
node6 --> endNode
startNode --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 -->|skip| endNode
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
class node4,node8 terminal;
class node1,node5,node6,node10,node11 production;
class junction0,junction2,junction3,junction7,junction9 junction;
```

## decimal_integer_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["0"])
junction1((+))
node2["non_zero_digit"]
junction3((+))
junction4((+))
junction5((+))
node6(["_"])
node7["decimal_digit"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 -->|zero| endNode
junction1 --> junction3
junction3 -->|skip| junction5
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction4
junction4 -->|repeat| junction3
junction4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node6 terminal;
class node2,node7 production;
class junction1,junction3,junction4,junction5 junction;
```

## decimal_digits

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decimal_digit"]
junction2((+))
junction3((+))
junction4((+))
node5(["_"])
node6["decimal_digit"]
startNode --> node1
node1 --> junction0
junction0 -->|zero| endNode
junction0 --> junction2
junction2 -->|skip| junction4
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

## decimal_digit

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["0"])
node1["non_zero_digit"]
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
class node1 production;
```

## non_zero_digit

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["1"])
node1(["2"])
node2(["3"])
node3(["4"])
node4(["5"])
node5(["6"])
node6(["7"])
node7(["8"])
node8(["9"])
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
class node0,node1,node2,node3,node4,node5,node6,node7,node8 terminal;
```

## exponent_part

[Source production](./Experimental.ebnf)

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
node6["decimal_digits"]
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

## binary_integer_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["0b"])
node2(["0B"])
junction3((+))
node4["binary_digit"]
junction5((+))
junction6((+))
junction7((+))
node8(["_"])
node9["binary_digit"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node4
node4 --> junction3
junction3 -->|zero| endNode
junction3 --> junction5
junction5 -->|skip| junction7
junction5 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction6
junction6 -->|repeat| junction5
junction6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node8 terminal;
class node4,node9 production;
class junction0,junction3,junction5,junction6,junction7 junction;
```

## binary_digit

[Source production](./Experimental.ebnf)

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

## octal_integer_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["0o"])
node2(["0O"])
junction3((+))
node4["octal_digit"]
junction5((+))
junction6((+))
junction7((+))
node8(["_"])
node9["octal_digit"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node4
node4 --> junction3
junction3 -->|zero| endNode
junction3 --> junction5
junction5 -->|skip| junction7
junction5 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction6
junction6 -->|repeat| junction5
junction6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node8 terminal;
class node4,node9 production;
class junction0,junction3,junction5,junction6,junction7 junction;
```

## octal_digit

[Source production](./Experimental.ebnf)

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

## hexadecimal_integer_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["0x"])
node2(["0X"])
junction3((+))
node4["hexadecimal_digit"]
junction5((+))
junction6((+))
junction7((+))
node8(["_"])
node9["hexadecimal_digit"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node4
node4 --> junction3
junction3 -->|zero| endNode
junction3 --> junction5
junction5 -->|skip| junction7
junction5 --> node8
node8 --> junction7
junction7 --> node9
node9 --> junction6
junction6 -->|repeat| junction5
junction6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node2,node8 terminal;
class node4,node9 production;
class junction0,junction3,junction5,junction6,junction7 junction;
```

## hexadecimal_digit

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["decimal_digit"]
node1(["a"])
node2(["b"])
node3(["c"])
node4(["d"])
node5(["e"])
node6(["f"])
node7(["A"])
node8(["B"])
node9(["C"])
node10(["D"])
node11(["E"])
node12(["F"])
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

## bigint_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decimal_integer_literal"]
node2["binary_integer_literal"]
node3["octal_integer_literal"]
node4["hexadecimal_integer_literal"]
node5(["n"])
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
startNode --> node3
node3 --> junction0
startNode --> node4
node4 --> junction0
junction0 --> node5
node5 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5 terminal;
class node1,node2,node3,node4 production;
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

## double_string_characters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["double_string_character"]
junction2((+))
junction3((+))
node4["double_string_character"]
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

## single_string_characters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["single_string_character"]
junction2((+))
junction3((+))
node4["single_string_character"]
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

## double_string_character

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["source character except double quote, backslash, CR and LF"]
junction1((+))
node2(["\"])
node3["string_escape_sequence"]
node4["line_continuation"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node3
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
class node2 terminal;
class node0 pseudo;
class node3,node4 production;
class junction1 junction;
```

## single_string_character

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["source character except single quote, backslash, CR and LF"]
junction1((+))
node2(["\"])
node3["string_escape_sequence"]
node4["line_continuation"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node3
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
class node2 terminal;
class node0 pseudo;
class node3,node4 production;
class junction1 junction;
```

## string_escape_sequence

[Source production](./Experimental.ebnf)

```text
Legacy decimal escapes and Unicode code-point validity follow ECMA-262
lexical and early-error rules, including strict-mode restrictions:
https://tc39.es/ecma262/multipage/ecmascript-language-lexical-grammar.html#sec-literals-string-literals
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0(["'"])
node1(["#quot;"])
node2(["\"])
node3(["b"])
node4(["f"])
node5(["n"])
node6(["r"])
node7(["t"])
node8(["v"])
junction9((+))
node10(["0"])
node11["next code point is not a decimal digit"]
junction12((+))
node13(["x"])
junction14((+))
node15["hexadecimal_digit"]
node16["hexadecimal_digit"]
node17["unicode_escape_sequence"]
node18["non-escape character"]
node19["legacy decimal escape sequence"]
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
junction9 --> node11
node11 --> endNode
startNode --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 --> node16
node16 --> endNode
startNode --> node17
node17 --> endNode
startNode --> node18
node18 --> endNode
startNode --> node19
node19 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node0,node1,node2,node3,node4,node5,node6,node7,node8,node10,node13 terminal;
class node11,node18,node19 pseudo;
class node15,node16,node17 production;
class junction9,junction12,junction14 junction;
```

## unicode_escape_sequence

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["u"])
junction2((+))
node3["hexadecimal_digit"]
junction4((+))
node5["hexadecimal_digit"]
junction6((+))
node7["hexadecimal_digit"]
node8["hexadecimal_digit"]
junction9((+))
node10(["u"])
junction11((+))
node12(["{"])
junction13((+))
node14["hexadecimal_digit"]
junction15((+))
junction16((+))
junction17((+))
node18["hexadecimal_digit"]
junction19((+))
node20(["}"])
node21["code point value at most 10FFFF"]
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
startNode --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 --> node14
node14 --> junction13
junction13 -->|zero| junction15
junction13 --> junction16
junction16 --> node18
node18 --> junction17
junction17 -->|repeat| junction16
junction17 --> junction15
junction15 --> node20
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
class node1,node10,node12,node20 terminal;
class node21 pseudo;
class node3,node5,node7,node8,node14,node18 production;
class junction0,junction2,junction4,junction6,junction9,junction11,junction13,junction15,junction16,junction17,junction19 junction;
```

## line_continuation

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["\"])
node2["LineTerminatorSequence"]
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
junction5((+))
junction6((+))
junction7((+))
node8["template_middle"]
node9["expression"]
node10["template_tail"]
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
junction4 --> node10
node10 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node3,node8,node9,node10 production;
class junction0,junction2,junction4,junction5,junction6,junction7 junction;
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
junction6((+))
node7["assignment_pattern"]
junction8((+))
node9(["="])
node10["assignment_expression"]
node11["arrow_function"]
node12["yield_expression"]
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
class node9 terminal;
class node0,node2,node4,node5,node7,node10,node11,node12 production;
class junction1,junction3,junction6,junction8 junction;
```

## assignment_pattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["object_assignment_pattern"]
node1["array_assignment_pattern"]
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

## object_assignment_pattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["{"])
junction2((+))
node3["assignment_rest_property"]
node4(["}"])
junction5((+))
node6(["{"])
junction7((+))
node8["assignment_property_list"]
junction9((+))
junction10((+))
node11([","])
node12["assignment_rest_property"]
node13(["}"])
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
junction7 --> node11
node11 --> junction10
junction10 -->|skip| junction9
junction10 --> node12
node12 --> junction9
junction9 --> node13
node13 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4,node6,node11,node13 terminal;
class node3,node8,node12 production;
class junction0,junction2,junction5,junction7,junction9,junction10 junction;
```

## assignment_property_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["assignment_property"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["assignment_property"]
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

## assignment_property

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["identifier_reference"]
node2["initializer"]
junction3((+))
node4["property_name"]
junction5((+))
node6([":"])
node7["assignment_element"]
startNode --> node1
node1 --> junction0
junction0 -->|skip| endNode
junction0 --> node2
node2 --> endNode
startNode --> node4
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
class node6 terminal;
class node1,node2,node4,node7 production;
class junction0,junction3,junction5 junction;
```

## assignment_rest_property

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
node2["left_hand_side_expression"]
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

## array_assignment_pattern

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
node3["elision"]
junction4((+))
node5["assignment_rest_element"]
node6(["]"])
junction7((+))
node8(["["])
junction9((+))
node10["assignment_element_list"]
junction11((+))
junction12((+))
node13([","])
junction14((+))
node15["elision"]
node16["assignment_rest_element"]
node17(["]"])
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|skip| junction4
junction2 --> node5
node5 --> junction4
junction4 --> node6
node6 --> endNode
startNode --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 -->|skip| junction11
junction9 --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction14 -->|skip| junction11
junction14 --> node16
node16 --> junction11
junction11 --> node17
node17 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node6,node8,node13,node17 terminal;
class node3,node5,node10,node15,node16 production;
class junction0,junction2,junction4,junction7,junction9,junction11,junction12,junction14 junction;
```

## assignment_element_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["elision"]
junction2((+))
node3["assignment_element"]
junction4((+))
junction5((+))
junction6((+))
node7([","])
junction8((+))
node9["elision"]
node10["assignment_element"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction2 -->|zero| endNode
junction2 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> junction5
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
class node7 terminal;
class node1,node3,node9,node10 production;
class junction0,junction2,junction4,junction5,junction6,junction8 junction;
```

## assignment_element

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["left_hand_side_expression"]
node2["assignment_pattern"]
node3["initializer"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 -->|skip| endNode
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
class node1,node2,node3 production;
class junction0 junction;
```

## assignment_rest_element

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
node2["left_hand_side_expression"]
node3["assignment_pattern"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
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
class node1 terminal;
class node2,node3 production;
class junction0 junction;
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
junction12((+))
node13["no line terminator here"]
junction14((+))
node15(["as"])
node16(["satisfies"])
node17["type"]
node18["const_type"]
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
junction2 --> node13
node13 --> junction12
junction12 --> node15
node15 --> junction14
junction12 --> node16
node16 --> junction14
junction14 --> node17
node17 --> junction3
junction14 --> node18
node18 --> junction3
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
class node5,node6,node7,node8,node9,node10,node15,node16 terminal;
class node13 pseudo;
class node1,node11,node17,node18 production;
class junction0,junction2,junction3,junction4,junction12,junction14 junction;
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
junction1((+))
node2(["async"])
node3["no_line_terminator_here"]
junction4((+))
node5["binding_identifier"]
junction6((+))
node7["no_line_terminator_here"]
junction8((+))
node9(["=>"])
node10["concise_body"]
junction11((+))
junction12((+))
node13(["async"])
node14["no_line_terminator_here"]
junction15((+))
node16["type_parameters"]
junction17((+))
node18["arrow_parameters"]
junction19((+))
node20["return_type_annotation"]
junction21((+))
node22["no_line_terminator_here"]
junction23((+))
node24(["=>"])
node25["concise_body"]
startNode -->|skip| junction0
startNode --> node2
node2 --> junction1
junction1 --> node3
node3 --> junction0
junction0 --> node5
node5 --> junction4
junction4 --> node7
node7 --> junction6
junction6 --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
startNode -->|skip| junction11
startNode --> node13
node13 --> junction12
junction12 --> node14
node14 --> junction11
junction11 -->|skip| junction15
junction11 --> node16
node16 --> junction15
junction15 --> node18
node18 --> junction17
junction17 -->|skip| junction19
junction17 --> node20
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
class node2,node9,node13,node24 terminal;
class node3,node7,node14,node22 pseudo;
class node5,node10,node16,node18,node20,node25 production;
class junction0,junction1,junction4,junction6,junction8,junction11,junction12,junction15,junction17,junction19,junction21,junction23 junction;
```

## arrow_parameters

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
node3["unique_formal_parameters"]
node4([")"])
junction5((+))
node6(["("])
junction7((+))
node8["parameter_list"]
node9([")"])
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
node1["ts_type_assertion"]
junction2((+))
node3(["delete"])
node4["unary_expression"]
junction5((+))
node6(["void"])
node7["unary_expression"]
junction8((+))
node9(["typeof"])
node10["unary_expression"]
junction11((+))
node12(["+"])
node13["unary_expression"]
junction14((+))
node15(["-"])
node16["unary_expression"]
junction17((+))
node18(["~"])
node19["unary_expression"]
junction20((+))
node21(["!"])
node22["unary_expression"]
junction23((+))
node24(["await"])
node25["unary_expression"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node3
node3 --> junction2
junction2 --> node4
node4 --> endNode
startNode --> node6
node6 --> junction5
junction5 --> node7
node7 --> endNode
startNode --> node9
node9 --> junction8
junction8 --> node10
node10 --> endNode
startNode --> node12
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
junction20 --> node22
node22 --> endNode
startNode --> node24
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
class node3,node6,node9,node12,node15,node18,node21,node24 terminal;
class node0,node1,node4,node7,node10,node13,node16,node19,node22,node25 production;
class junction2,junction5,junction8,junction11,junction14,junction17,junction20,junction23 junction;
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

## new_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["member_expression"]
junction1((+))
node2(["new"])
node3["new_expression"]
startNode --> node0
node0 --> endNode
startNode --> node2
node2 --> junction1
junction1 --> node3
node3 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2 terminal;
class node0,node3 production;
class junction1 junction;
```

## member_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["primary_expression"]
junction1((+))
node2(["super"])
junction3((+))
node4(["."])
node5["identifier_name"]
junction6((+))
node7(["super"])
junction8((+))
node9(["["])
junction10((+))
node11["expression"]
node12(["]"])
junction13((+))
node14(["new"])
junction15((+))
node16(["."])
node17(["target"])
junction18((+))
node19(["import"])
junction20((+))
node21(["."])
node22(["meta"])
junction23((+))
node24["member_expression"]
junction25((+))
node26(["["])
junction27((+))
node28["expression"]
node29(["]"])
junction30((+))
node31["member_expression"]
junction32((+))
node33(["."])
node34["identifier_name"]
junction35((+))
node36["member_expression"]
junction37((+))
node38(["."])
node39["private_identifier"]
junction40((+))
node41["member_expression"]
node42["template_literal"]
junction43((+))
node44["member_expression"]
junction45((+))
node46["type_arguments"]
junction47((+))
node48["TypeScript type-argument follow and lookahead restrictions"]
node49["instantiation expression is not directly followed by a property access"]
junction50((+))
node51["member_expression"]
junction52((+))
node53["type_arguments"]
node54["template_literal"]
junction55((+))
node56(["new"])
junction57((+))
node58["member_expression"]
node59["arguments"]
junction60((+))
node61["member_expression"]
junction62((+))
node63["no_line_terminator_here"]
node64(["!"])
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
junction23 --> node26
node26 --> junction25
junction25 --> node28
node28 --> junction27
junction27 --> node29
node29 --> endNode
startNode --> node31
node31 --> junction30
junction30 --> node33
node33 --> junction32
junction32 --> node34
node34 --> endNode
startNode --> node36
node36 --> junction35
junction35 --> node38
node38 --> junction37
junction37 --> node39
node39 --> endNode
startNode --> node41
node41 --> junction40
junction40 --> node42
node42 --> endNode
startNode --> node44
node44 --> junction43
junction43 --> node46
node46 --> junction45
junction45 --> node48
node48 --> junction47
junction47 --> node49
node49 --> endNode
startNode --> node51
node51 --> junction50
junction50 --> node53
node53 --> junction52
junction52 --> node54
node54 --> endNode
startNode --> node56
node56 --> junction55
junction55 --> node58
node58 --> junction57
junction57 -->|skip| endNode
junction57 --> node59
node59 --> endNode
startNode --> node61
node61 --> junction60
junction60 --> node63
node63 --> junction62
junction62 --> node64
node64 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node4,node7,node9,node12,node14,node16,node17,node19,node21,node22,node26,node29,node33,node38,node56,node64 terminal;
class node48,node49,node63 pseudo;
class node0,node5,node11,node24,node28,node31,node34,node36,node39,node41,node42,node44,node46,node51,node53,node54,node58,node59,node61 production;
class junction1,junction3,junction6,junction8,junction10,junction13,junction15,junction18,junction20,junction23,junction25,junction27,junction30,junction32,junction35,junction37,junction40,junction43,junction45,junction47,junction50,junction52,junction55,junction57,junction60,junction62 junction;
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
node27["call_expression"]
junction28((+))
node29["type_arguments"]
junction30((+))
node31["TypeScript type-argument follow and lookahead restrictions"]
node32["instantiation expression is not directly followed by a property access"]
junction33((+))
node34["call_expression"]
junction35((+))
node36["no_line_terminator_here"]
node37(["!"])
junction38((+))
node39(["super"])
node40["arguments"]
junction41((+))
node42(["import"])
node43["import_call_arguments"]
junction44((+))
node45(["import"])
junction46((+))
node47(["."])
junction48((+))
node49(["defer"])
node50["import_call_arguments"]
junction51((+))
node52(["import"])
junction53((+))
node54(["."])
junction55((+))
node56(["source"])
node57["import_call_arguments"]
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
junction26 --> node29
node29 --> junction28
junction28 --> node31
node31 --> junction30
junction30 --> node32
node32 --> endNode
startNode --> node34
node34 --> junction33
junction33 --> node36
node36 --> junction35
junction35 --> node37
node37 --> endNode
startNode --> node39
node39 --> junction38
junction38 --> node40
node40 --> endNode
startNode --> node42
node42 --> junction41
junction41 --> node43
node43 --> endNode
startNode --> node45
node45 --> junction44
junction44 --> node47
node47 --> junction46
junction46 --> node49
node49 --> junction48
junction48 --> node50
node50 --> endNode
startNode --> node52
node52 --> junction51
junction51 --> node54
node54 --> junction53
junction53 --> node56
node56 --> junction55
junction55 --> node57
node57 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node9,node12,node16,node21,node37,node39,node42,node45,node47,node49,node52,node54,node56 terminal;
class node31,node32,node36 pseudo;
class node1,node2,node4,node5,node7,node11,node14,node17,node19,node22,node24,node25,node27,node29,node34,node40,node43,node50,node57 production;
class junction0,junction3,junction6,junction8,junction10,junction13,junction15,junction18,junction20,junction23,junction26,junction28,junction30,junction33,junction35,junction38,junction41,junction44,junction46,junction48,junction51,junction53,junction55 junction;
```

## optional_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["member_expression"]
node2["optional_chain"]
junction3((+))
node4["call_expression"]
node5["optional_chain"]
junction6((+))
node7["optional_expression"]
node8["optional_chain"]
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
class node1,node2,node4,node5,node7,node8 production;
class junction0,junction3,junction6 junction;
```

## optional_chain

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
node8["private_identifier"]
junction9((+))
node10(["?."])
junction11((+))
node12(["["])
junction13((+))
node14["expression"]
node15(["]"])
junction16((+))
node17["optional_chain"]
node18["arguments"]
junction19((+))
node20["optional_chain"]
junction21((+))
node22(["["])
junction23((+))
node24["expression"]
node25(["]"])
junction26((+))
node27["optional_chain"]
junction28((+))
node29(["."])
node30["identifier_name"]
junction31((+))
node32["optional_chain"]
junction33((+))
node34(["."])
node35["private_identifier"]
junction36((+))
node37["optional_chain"]
node38["template_literal"]
junction39((+))
node40["optional_chain"]
junction41((+))
node42["type_arguments"]
junction43((+))
node44["TypeScript type-argument follow and lookahead restrictions"]
node45["instantiation expression is not directly followed by a property access"]
junction46((+))
node47["optional_chain"]
junction48((+))
node49["no_line_terminator_here"]
node50(["!"])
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
startNode --> node10
node10 --> junction9
junction9 --> node12
node12 --> junction11
junction11 --> node14
node14 --> junction13
junction13 --> node15
node15 --> endNode
startNode --> node17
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
startNode --> node27
node27 --> junction26
junction26 --> node29
node29 --> junction28
junction28 --> node30
node30 --> endNode
startNode --> node32
node32 --> junction31
junction31 --> node34
node34 --> junction33
junction33 --> node35
node35 --> endNode
startNode --> node37
node37 --> junction36
junction36 --> node38
node38 --> endNode
startNode --> node40
node40 --> junction39
junction39 --> node42
node42 --> junction41
junction41 --> node44
node44 --> junction43
junction43 --> node45
node45 --> endNode
startNode --> node47
node47 --> junction46
junction46 --> node49
node49 --> junction48
junction48 --> node50
node50 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4,node7,node10,node12,node15,node22,node25,node29,node34,node50 terminal;
class node44,node45,node49 pseudo;
class node2,node5,node8,node14,node17,node18,node20,node24,node27,node30,node32,node35,node37,node38,node40,node42,node47 production;
class junction0,junction3,junction6,junction9,junction11,junction13,junction16,junction19,junction21,junction23,junction26,junction28,junction31,junction33,junction36,junction39,junction41,junction43,junction46,junction48 junction;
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
node3["regular_expression_first_character"]
junction4((+))
junction5((+))
junction6((+))
node7["regular_expression_character"]
junction8((+))
node9(["/"])
junction10((+))
junction11((+))
node12["identifier_part_character"]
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
junction4 --> node9
node9 --> junction8
junction8 -->|zero| endNode
junction8 --> junction10
junction10 --> node12
node12 --> junction11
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
class node1,node9 terminal;
class node3,node7,node12 production;
class junction0,junction2,junction4,junction5,junction6,junction8,junction10,junction11 junction;
```

## regular_expression_first_character

[Source production](./Experimental.ebnf)

```text
These productions identify the literal's lexical boundaries. A non-terminator
is any source character except a line terminator. The first-character
class additionally excludes *, backslash, / and [; the character class
excludes backslash, / and [; the class-character class excludes ] and
backslash. Its body and flags must also satisfy the separate ECMA-262
regular-expression grammar:
https://tc39.es/ecma262/multipage/ecmascript-language-lexical-grammar.html#sec-literals-regular-expression-literals
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["regular expression first character"]
node1["regular_expression_backslash_sequence"]
node2["regular_expression_class"]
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
class node0 pseudo;
class node1,node2 production;
```

## regular_expression_character

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["regular expression character"]
node1["regular_expression_backslash_sequence"]
node2["regular_expression_class"]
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
class node0 pseudo;
class node1,node2 production;
```

## regular_expression_backslash_sequence

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["\"])
node2["regular expression non-terminator"]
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

## regular_expression_class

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
node5["regular_expression_class_character"]
node6(["]"])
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

## regular_expression_class_character

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["regular expression class character"]
node1["regular_expression_backslash_sequence"]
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

## array_literal

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["["])
junction2((+))
node3["elision"]
node4(["]"])
junction5((+))
node6(["["])
junction7((+))
node8["element_list"]
junction9((+))
junction10((+))
node11([","])
node12["elision"]
node13(["]"])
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
junction7 -->|skip| junction9
junction7 --> node11
node11 --> junction10
junction10 --> node12
node12 --> junction9
junction9 --> node13
node13 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node4,node6,node11,node13 terminal;
class node3,node8,node12 production;
class junction0,junction2,junction5,junction7,junction9,junction10 junction;
```

## element_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["elision"]
junction2((+))
node3["assignment_expression"]
node4["spread_element"]
junction5((+))
junction6((+))
junction7((+))
node8([","])
junction9((+))
node10["elision"]
node11["assignment_expression"]
node12["spread_element"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction0 --> node4
node4 --> junction2
junction2 -->|zero| endNode
junction2 --> junction5
junction5 --> node8
node8 --> junction7
junction7 --> node10
node10 --> junction9
junction9 --> node11
node11 --> junction6
junction9 --> node12
node12 --> junction6
junction6 -->|repeat| junction5
junction6 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node8 terminal;
class node1,node3,node4,node10,node11,node12 production;
class junction0,junction2,junction5,junction6,junction7,junction9 junction;
```

## spread_element

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["..."])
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
node0["identifier_reference"]
junction1((+))
node2["property_name"]
junction3((+))
node4([":"])
node5["assignment_expression"]
junction6((+))
node7(["..."])
node8["assignment_expression"]
node9["method_definition"]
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
class node4,node7 terminal;
class node0,node2,node5,node8,node9 production;
class junction1,junction3,junction6 junction;
```

## arguments

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["type_arguments"]
junction2((+))
node3(["("])
junction4((+))
junction5((+))
node6["argument_list"]
node7([","])
node8([")"])
startNode -->|skip| junction0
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
class node3,node7,node8 terminal;
class node1,node6 production;
class junction0,junction2,junction4,junction5 junction;
```

## argument_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["assignment_expression"]
node2["spread_element"]
junction3((+))
junction4((+))
junction5((+))
node6([","])
node7["assignment_expression"]
node8["spread_element"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 -->|zero| endNode
junction0 --> junction3
junction3 --> node6
node6 --> junction5
junction5 --> node7
node7 --> junction4
junction5 --> node8
node8 --> junction4
junction4 -->|repeat| junction3
junction4 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node6 terminal;
class node1,node2,node7,node8 production;
class junction0,junction3,junction4,junction5 junction;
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

## typescript_source_file

[Source production](./Experimental.ebnf)

```text
8.4 Functions and declarations
```

```text
Start production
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
node1["import_alias_declaration"]
node2["import_require_declaration"]
node3["export_declaration"]
node4["export_assignment"]
node5["statement_list_item"]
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
node8["semicolon"]
junction9((+))
node10(["import"])
junction11((+))
node12["module_specifier"]
junction13((+))
node14["with_clause"]
node15["semicolon"]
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
node26["semicolon"]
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
node37["semicolon"]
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
node48["semicolon"]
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
class node1,node10,node17,node19,node28,node30,node39,node41 terminal;
class node3,node5,node7,node8,node12,node14,node15,node21,node23,node25,node26,node32,node34,node36,node37,node43,node45,node47,node48 production;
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
node8["semicolon"]
junction9((+))
node10(["export"])
junction11((+))
node12["named_exports"]
node13["semicolon"]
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
node36["semicolon"]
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
node52["semicolon"]
junction53((+))
node54(["export"])
junction55((+))
node56(["type"])
junction57((+))
node58["named_exports"]
node59["semicolon"]
junction60((+))
node61(["export"])
junction62((+))
node63(["as"])
junction64((+))
node65(["namespace"])
junction66((+))
node67["identifier"]
node68["semicolon"]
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
class node1,node10,node15,node18,node21,node23,node26,node28,node31,node33,node38,node40,node43,node45,node54,node56,node61,node63,node65,node70,node73,node76,node79 terminal;
class node3,node5,node7,node8,node12,node13,node16,node19,node24,node29,node35,node36,node41,node47,node49,node51,node52,node58,node59,node67,node68,node71,node74,node77,node80 production;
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
node4["semicolon"]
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
class node3,node4 production;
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

## expression_statement

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["expression"]
node2["semicolon"]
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
node12["semicolon"]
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
junction28((+))
node29(["var"])
node30["variable_declaration_list"]
junction31((+))
node32(["let"])
node33["binding_list"]
junction34((+))
node35(["const"])
node36["initialized_binding_list"]
junction37((+))
node38(["await"])
junction39((+))
node40(["using"])
junction41((+))
node42["no_line_terminator_here"]
node43["for_using_binding_list"]
junction44((+))
node45([";"])
junction46((+))
node47["expression"]
junction48((+))
node49([";"])
junction50((+))
node51["expression"]
junction52((+))
node53([")"])
node54["statement"]
junction55((+))
node56(["for"])
junction57((+))
node58(["await"])
junction59((+))
node60(["("])
junction61((+))
node62["for_in_or_of_binding"]
junction63((+))
node64(["await"])
junction65((+))
node66(["using"])
junction67((+))
node68["no_line_terminator_here"]
node69["binding_identifier"]
junction70((+))
node71(["of"])
junction72((+))
node73["assignment_expression"]
junction74((+))
node75([")"])
node76["statement"]
junction77((+))
node78(["for"])
junction79((+))
node80(["("])
junction81((+))
node82["for_in_or_of_binding"]
junction83((+))
node84(["in"])
junction85((+))
node86["expression"]
junction87((+))
node88([")"])
node89["statement"]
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
junction24 --> node29
node29 --> junction28
junction28 --> node30
node30 --> junction26
junction24 --> node32
node32 --> junction31
junction31 --> node33
node33 --> junction26
junction24 --> node35
node35 --> junction34
junction34 --> node36
node36 --> junction26
junction24 -->|skip| junction37
junction24 --> node38
node38 --> junction37
junction37 --> node40
node40 --> junction39
junction39 --> node42
node42 --> junction41
junction41 --> node43
node43 --> junction26
junction26 --> node45
node45 --> junction44
junction44 -->|skip| junction46
junction44 --> node47
node47 --> junction46
junction46 --> node49
node49 --> junction48
junction48 -->|skip| junction50
junction48 --> node51
node51 --> junction50
junction50 --> node53
node53 --> junction52
junction52 --> node54
node54 --> endNode
startNode --> node56
node56 --> junction55
junction55 -->|skip| junction57
junction55 --> node58
node58 --> junction57
junction57 --> node60
node60 --> junction59
junction59 --> node62
node62 --> junction61
junction59 -->|skip| junction63
junction59 --> node64
node64 --> junction63
junction63 --> node66
node66 --> junction65
junction65 --> node68
node68 --> junction67
junction67 --> node69
node69 --> junction61
junction61 --> node71
node71 --> junction70
junction70 --> node73
node73 --> junction72
junction72 --> node75
node75 --> junction74
junction74 --> node76
node76 --> endNode
startNode --> node78
node78 --> junction77
junction77 --> node80
node80 --> junction79
junction79 --> node82
node82 --> junction81
junction81 --> node84
node84 --> junction83
junction83 --> node86
node86 --> junction85
junction85 --> node88
node88 --> junction87
junction87 --> node89
node89 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node5,node7,node11,node14,node16,node20,node23,node25,node29,node32,node35,node38,node40,node45,node49,node53,node56,node58,node60,node64,node66,node71,node75,node78,node80,node84,node88 terminal;
class node42,node68 pseudo;
class node3,node9,node12,node18,node21,node27,node30,node33,node36,node43,node47,node51,node54,node62,node69,node73,node76,node82,node86,node89 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction13,junction15,junction17,junction19,junction22,junction24,junction26,junction28,junction31,junction34,junction37,junction39,junction41,junction44,junction46,junction48,junction50,junction52,junction55,junction57,junction59,junction61,junction63,junction65,junction67,junction70,junction72,junction74,junction77,junction79,junction81,junction83,junction85,junction87 junction;
```

## for_using_binding_list

[Source production](./Experimental.ebnf)

```text
Also used by standalone resource declarations.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["for_using_binding"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["for_using_binding"]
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

## for_using_binding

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

## for_in_or_of_binding

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0["left_hand_side_expression"]
node1["assignment_pattern"]
junction2((+))
node3(["let"])
node4(["const"])
node5(["var"])
junction6((+))
node7["binding_identifier_or_pattern"]
node8["type_annotation"]
startNode --> node0
node0 --> endNode
startNode --> node1
node1 --> endNode
startNode --> node3
node3 --> junction2
startNode --> node4
node4 --> junction2
startNode --> node5
node5 --> junction2
junction2 --> node7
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
class node3,node4,node5 terminal;
class node0,node1,node7,node8 production;
class junction2,junction6 junction;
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
junction3((+))
node4["no_line_terminator_here"]
node5["identifier_name"]
node6["semicolon"]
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
class node4 pseudo;
class node5,node6 production;
class junction0,junction2,junction3 junction;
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
junction3((+))
node4["no_line_terminator_here"]
node5["identifier_name"]
node6["semicolon"]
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
class node4 pseudo;
class node5,node6 production;
class junction0,junction2,junction3 junction;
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
junction3((+))
node4["no_line_terminator_here"]
node5["expression"]
node6["semicolon"]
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
class node4 pseudo;
class node5,node6 production;
class junction0,junction2,junction3 junction;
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
node6["semicolon"]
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
class node3 pseudo;
class node5,node6 production;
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
node6["finally_clause"]
node7["finally_clause"]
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
node2["semicolon"]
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

## semicolon

[Source production](./Experimental.ebnf)

```text
The second alternative denotes a zero-width inserted semicolon, only where
ECMA-262 automatic semicolon insertion applies. It is not arbitrary
omission, and cannot supply an empty statement or a for-header separator.
The standard includes the special do-while insertion case and restrictions
involving line terminators, end of input, and closing braces:
https://tc39.es/ecma262/multipage/ecmascript-language-lexical-grammar.html#sec-automatic-semicolon-insertion
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
node0([";"])
node1["automatic semicolon insertion"]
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
junction1((+))
node2(["async"])
node3["no_line_terminator_here"]
junction4((+))
node5(["function"])
junction6((+))
node7(["*"])
junction8((+))
node9["binding_identifier"]
junction10((+))
node11["type_parameters"]
junction12((+))
node13(["("])
junction14((+))
node15["parameter_list"]
junction16((+))
node17([")"])
junction18((+))
node19["return_type_annotation"]
junction20((+))
node21(["{"])
junction22((+))
node23["function_body"]
node24(["}"])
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
junction14 --> node17
node17 --> junction16
junction16 -->|skip| junction18
junction16 --> node19
node19 --> junction18
junction18 --> node21
node21 --> junction20
junction20 -->|skip| junction22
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
class node2,node5,node7,node13,node17,node21,node24 terminal;
class node3 pseudo;
class node9,node11,node15,node19,node23 production;
class junction0,junction1,junction4,junction6,junction8,junction10,junction12,junction14,junction16,junction18,junction20,junction22 junction;
```

## function_declaration

[Source production](./Experimental.ebnf)

```text
Bodyless signatures are subject to TypeScript's ambient and overload rules;
anonymous declarations are permitted only in appropriate default exports.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2(["async"])
node3["no_line_terminator_here"]
junction4((+))
node5(["function"])
junction6((+))
node7(["*"])
junction8((+))
node9["binding_identifier"]
junction10((+))
node11["type_parameters"]
junction12((+))
node13(["("])
junction14((+))
node15["parameter_list"]
junction16((+))
node17([")"])
junction18((+))
node19["return_type_annotation"]
junction20((+))
node21(["{"])
junction22((+))
node23["function_body"]
node24(["}"])
node25["semicolon"]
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
junction14 --> node17
node17 --> junction16
junction16 -->|skip| junction18
junction16 --> node19
node19 --> junction18
junction18 --> node21
node21 --> junction20
junction20 -->|skip| junction22
junction20 --> node23
node23 --> junction22
junction22 --> node24
node24 --> endNode
junction18 --> node25
node25 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node2,node5,node7,node13,node17,node21,node24 terminal;
class node3 pseudo;
class node9,node11,node15,node19,node23,node25 production;
class junction0,junction1,junction4,junction6,junction8,junction10,junction12,junction14,junction16,junction18,junction20,junction22 junction;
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
node6["namespace_declaration"]
node7["ambient_declaration"]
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

## lexical_declaration

[Source production](./Experimental.ebnf)

```text
Ambient context includes declare declarations, ambient namespaces and
declaration files. Additional ambient restrictions apply separately.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["let"])
junction2((+))
node3["binding_list"]
node4["semicolon"]
junction5((+))
node6(["const"])
junction7((+))
node8["initialized_binding_list"]
node9["semicolon"]
junction10((+))
node11["ambient declaration context"]
junction12((+))
node13(["const"])
junction14((+))
node15["binding_list"]
node16["semicolon"]
junction17((+))
node18(["await"])
junction19((+))
node20(["using"])
junction21((+))
node22["no_line_terminator_here"]
junction23((+))
node24["for_using_binding_list"]
node25["semicolon"]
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
junction12 --> node15
node15 --> junction14
junction14 --> node16
node16 --> endNode
startNode -->|skip| junction17
startNode --> node18
node18 --> junction17
junction17 --> node20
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
class node1,node6,node13,node18,node20 terminal;
class node11,node22 pseudo;
class node3,node4,node8,node9,node15,node16,node24,node25 production;
class junction0,junction2,junction5,junction7,junction10,junction12,junction14,junction17,junction19,junction21,junction23 junction;
```

## initialized_binding_list

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["initialized_binding"]
junction2((+))
junction3((+))
junction4((+))
node5([","])
node6["initialized_binding"]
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

## initialized_binding

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["binding_identifier_or_pattern"]
junction2((+))
node3["type_annotation"]
node4["initializer"]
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

## class_expression

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["decorator_list"]
junction2((+))
node3(["class"])
junction4((+))
node5["binding_identifier"]
junction6((+))
node7["type_parameters"]
junction8((+))
node9["class_heritage"]
junction10((+))
node11(["{"])
junction12((+))
node13["class_element_list"]
node14(["}"])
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
class node3,node11,node14 terminal;
class node1,node5,node7,node9,node13 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12 junction;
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

```text
TypeScript restricts modifier order, combinations and permitted members.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["static"])
node2["block"]
junction3((+))
node4["class_member_modifiers"]
node5["field_definition"]
node6["auto_accessor_definition"]
node7["method_definition"]
node8["private_method_definition"]
node9["class_method_signature"]
node10["index_member_declaration"]
junction11((+))
node12(["constructor"])
junction13((+))
node14(["("])
junction15((+))
node16["parameter_list"]
junction17((+))
node18([")"])
junction19((+))
node20(["{"])
junction21((+))
node22["function_body"]
node23(["}"])
node24["semicolon"]
node25([";"])
junction26((+))
node27["decorator_list"]
junction28((+))
node29["class_member_modifiers"]
node30["field_definition"]
node31["auto_accessor_definition"]
node32["method_definition"]
node33["private_method_definition"]
startNode --> node1
node1 --> junction0
junction0 --> node2
node2 --> endNode
startNode --> node4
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
junction3 --> node12
node12 --> junction11
junction11 --> node14
node14 --> junction13
junction13 -->|skip| junction15
junction13 --> node16
node16 --> junction15
junction15 --> node18
node18 --> junction17
junction17 --> node20
node20 --> junction19
junction19 -->|skip| junction21
junction19 --> node22
node22 --> junction21
junction21 --> node23
node23 --> endNode
junction17 --> node24
node24 --> endNode
junction3 --> node25
node25 --> endNode
startNode --> node27
node27 --> junction26
junction26 --> node29
node29 --> junction28
junction28 --> node30
node30 --> endNode
junction28 --> node31
node31 --> endNode
junction28 --> node32
node32 --> endNode
junction28 --> node33
node33 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node12,node14,node18,node20,node23,node25 terminal;
class node2,node4,node5,node6,node7,node8,node9,node10,node16,node22,node24,node27,node29,node30,node31,node32,node33 production;
class junction0,junction3,junction11,junction13,junction15,junction17,junction19,junction21,junction26,junction28 junction;
```

## class_member_modifiers

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2(["public"])
node3(["private"])
node4(["protected"])
node5(["readonly"])
node6(["abstract"])
node7(["static"])
node8(["declare"])
node9(["override"])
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
junction0 --> node6
node6 --> junction1
junction0 --> node7
node7 --> junction1
junction0 --> node8
node8 --> junction1
junction0 --> node9
node9 --> junction1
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
class node2,node3,node4,node5,node6,node7,node8,node9 terminal;
class junction0,junction1 junction;
```

## field_definition

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["property_name"]
node2["private_identifier"]
junction3((+))
junction4((+))
node5(["!"])
node6["type_annotation"]
junction7((+))
node8(["?"])
junction9((+))
node10["type_annotation"]
node11["initializer"]
node12["semicolon"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 --> node5
node5 --> junction4
junction4 --> node6
node6 --> junction3
junction0 -->|skip| junction7
junction0 --> node8
node8 --> junction7
junction7 -->|skip| junction9
junction7 --> node10
node10 --> junction9
junction9 -->|skip| junction3
junction9 --> node11
node11 --> junction3
junction3 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node5,node8 terminal;
class node1,node2,node6,node10,node11,node12 production;
class junction0,junction3,junction4,junction7,junction9 junction;
```

## auto_accessor_definition

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["accessor"])
junction2((+))
node3["property_name"]
node4["private_identifier"]
junction5((+))
junction6((+))
node7(["!"])
node8["type_annotation"]
junction9((+))
node10["type_annotation"]
node11["initializer"]
node12["semicolon"]
startNode --> node1
node1 --> junction0
junction0 --> node3
node3 --> junction2
junction0 --> node4
node4 --> junction2
junction2 --> node7
node7 --> junction6
junction6 --> node8
node8 --> junction5
junction2 -->|skip| junction9
junction2 --> node10
node10 --> junction9
junction9 -->|skip| junction5
junction9 --> node11
node11 --> junction5
junction5 --> node12
node12 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node1,node7 terminal;
class node3,node4,node8,node10,node11,node12 production;
class junction0,junction2,junction5,junction6,junction9 junction;
```

## class_method_signature

[Source production](./Experimental.ebnf)

```text
Bodyless signatures are subject to TypeScript's abstract, ambient and
overload rules. They are class members, not object-literal methods.
```

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["property_name"]
node2["private_identifier"]
junction3((+))
node4(["?"])
junction5((+))
node6["type_parameters"]
junction7((+))
node8(["("])
junction9((+))
node10["parameter_list"]
junction11((+))
node12([")"])
junction13((+))
node14["return_type_annotation"]
node15["semicolon"]
junction16((+))
node17(["get"])
junction18((+))
node19["property_name"]
node20["private_identifier"]
junction21((+))
node22(["("])
junction23((+))
node24([")"])
junction25((+))
node26["return_type_annotation"]
node27["semicolon"]
junction28((+))
node29(["set"])
junction30((+))
node31["property_name"]
node32["private_identifier"]
junction33((+))
node34(["("])
junction35((+))
node36["parameter_list"]
junction37((+))
node38([")"])
node39["semicolon"]
startNode --> node1
node1 --> junction0
startNode --> node2
node2 --> junction0
junction0 -->|skip| junction3
junction0 --> node4
node4 --> junction3
junction3 -->|skip| junction5
junction3 --> node6
node6 --> junction5
junction5 --> node8
node8 --> junction7
junction7 -->|skip| junction9
junction7 --> node10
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
junction16 --> node20
node20 --> junction18
junction18 --> node22
node22 --> junction21
junction21 --> node24
node24 --> junction23
junction23 -->|skip| junction25
junction23 --> node26
node26 --> junction25
junction25 --> node27
node27 --> endNode
startNode --> node29
node29 --> junction28
junction28 --> node31
node31 --> junction30
junction28 --> node32
node32 --> junction30
junction30 --> node34
node34 --> junction33
junction33 --> node36
node36 --> junction35
junction35 --> node38
node38 --> junction37
junction37 --> node39
node39 --> endNode
classDef endpoint fill:#ffffff,stroke:#34495e;
classDef terminal fill:#d7edff,stroke:#145a8d;
classDef pseudo fill:#f5e8ff,stroke:#674ea7;
classDef production fill:#e4f2dc,stroke:#3a6e2b;
classDef external fill:#eef0ff,stroke:#5264a8;
classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;
classDef junction fill:transparent,stroke:transparent,color:transparent;
class startNode,endNode endpoint;
class node4,node8,node12,node17,node22,node24,node29,node34,node38 terminal;
class node1,node2,node6,node10,node14,node15,node19,node20,node26,node27,node31,node32,node36,node39 production;
class junction0,junction3,junction5,junction7,junction9,junction11,junction13,junction16,junction18,junction21,junction23,junction25,junction28,junction30,junction33,junction35,junction37 junction;
```

## method_definition

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2(["async"])
node3["no_line_terminator_here"]
junction4((+))
node5(["*"])
junction6((+))
node7["property_name"]
node8["method_definition_tail"]
junction9((+))
node10(["get"])
junction11((+))
node12["property_name"]
node13["getter_definition_tail"]
junction14((+))
node15(["set"])
junction16((+))
node17["property_name"]
node18["setter_definition_tail"]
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
class node2,node5,node10,node15 terminal;
class node3 pseudo;
class node7,node8,node12,node13,node17,node18 production;
class junction0,junction1,junction4,junction6,junction9,junction11,junction14,junction16 junction;
```

## private_method_definition

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
junction1((+))
node2(["async"])
node3["no_line_terminator_here"]
junction4((+))
node5(["*"])
junction6((+))
node7["private_identifier"]
node8["method_definition_tail"]
junction9((+))
node10(["get"])
junction11((+))
node12["private_identifier"]
node13["getter_definition_tail"]
junction14((+))
node15(["set"])
junction16((+))
node17["private_identifier"]
node18["setter_definition_tail"]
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
class node2,node5,node10,node15 terminal;
class node3 pseudo;
class node7,node8,node12,node13,node17,node18 production;
class junction0,junction1,junction4,junction6,junction9,junction11,junction14,junction16 junction;
```

## method_definition_tail

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["?"])
junction2((+))
node3["type_parameters"]
junction4((+))
node5(["("])
junction6((+))
node7["parameter_list"]
junction8((+))
node9([")"])
junction10((+))
node11["return_type_annotation"]
junction12((+))
node13(["{"])
junction14((+))
node15["function_body"]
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
class node1,node5,node9,node13,node16 terminal;
class node3,node7,node11,node15 production;
class junction0,junction2,junction4,junction6,junction8,junction10,junction12,junction14 junction;
```

## getter_definition_tail

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1(["("])
junction2((+))
node3([")"])
junction4((+))
node5["return_type_annotation"]
junction6((+))
node7(["{"])
junction8((+))
node9["function_body"]
node10(["}"])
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
class node1,node3,node7,node10 terminal;
class node5,node9 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## setter_definition_tail

[Source production](./Experimental.ebnf)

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
node7(["{"])
junction8((+))
node9["function_body"]
node10(["}"])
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
class node1,node5,node7,node10 terminal;
class node3,node9 production;
class junction0,junction2,junction4,junction6,junction8 junction;
```

## index_member_declaration

[Source production](./Experimental.ebnf)

```mermaid
flowchart LR
startNode([Start])
endNode([End])
junction0((+))
node1["index_signature"]
node2["semicolon"]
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
