# Operator binding reference

This reference expands the approved relative precedence in DEC-022/093/095/096/104
and the associativity rule in DEC-066 into one row per operator spelling. Binding
levels are ordinal: **1 is tightest, 24 is loosest**. They are not numeric
precedence values. Operators at the same level share associativity.

Rows within a level are ordered by operator spelling (ASCII lexicographic
order); `APPLY` is the synthetic operator inserted between adjacent operands.
The delimiters `(` `)` `{` `}` `[` `]` group syntax and are not precedence
operators, so they have no binding level or associativity.

DEC-095 adds `...` at level 21; the generic lexer and parser implement this
decision. The parser uses the existing binary CST with an inserted `EMPTY` on
the left and reports ungrouped chains as non-associative errors. Spread-context
legality remains semantic work.

DEC-096 replaces the name-declaration marker `@` with `#` at the same tightest
level. DEC-104 reintroduces `@` as a left-associative attribute-application
operator between `APPLY` and `!`. It applies the right-side attribute function
to the left expression; `@ #name` with an absent left operand defines an
attribute function. The frontend parses generic CST forms without validating
or executing attribute functions.

| Operator | Binding level | Associativity   | Notes                                                                                                                       |
| -------- | ------------: | --------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `#`      |             1 | Non-associative | Name-declaration operator (DEC-096).                                                                                        |
| `.`      |             2 | Left            | Member access; tighter than `->` (DEC-049).                                                                                 |
| `->`     |             3 | Non-associative | Function definition/type arrow; tighter than `APPLY` (DEC-093).                                                             |
| `APPLY`  |             4 | Left            | Implicit function application inserted between adjacent operands; tighter than `@` (DEC-093/104).                             |
| `@`      |             5 | Left            | Attribute application; applies a right-side attribute function to the left expression (DEC-104).                              |
| `!`      |             6 | Non-associative | Logical-not role in the source inventory; prefix/postfix form legality and meaning remain semantic questions.               |
| `++`     |             6 | Non-associative | Increment role; prefix/postfix forms use ordinary parsing, while operand legality and effects remain semantic questions.    |
| `--`     |             6 | Non-associative | Decrement role; prefix/postfix forms use ordinary parsing, while operand legality and effects remain semantic questions.    |
| `~`      |             6 | Non-associative | Bitwise-not role in the source inventory; operand legality is semantic.                                                     |
| `**`     |             7 | Right           | Exponentiation.                                                                                                             |
| `%`      |             8 | Left            | Modulo.                                                                                                                     |
| `*`      |             8 | Left            | Multiplication; unary/prefix interpretation is handled through `EMPTY` and semantic analysis.                               |
| `/`      |             8 | Left            | Division.                                                                                                                  |
| `+`      |             9 | Left            | Addition; prefix use is parsed as an ordinary operator form.                                                                |
| `-`      |             9 | Left            | Subtraction; prefix use is parsed as an ordinary operator form. No special parse rule applies to `a * -b` (DEC-065).        |
| `<<`     |            10 | Left            | Left shift.                                                                                                                 |
| `>>`     |            10 | Left            | Right shift.                                                                                                                |
| `&`      |            11 | Left            | Bitwise AND; unary/prefix interpretation is a semantic question.                                                            |
| `^`      |            12 | Left            | Bitwise XOR.                                                                                                                |
| `\|`     |            13 | Left            | Bitwise OR.                                                                                                                 |
| `<`      |            14 | Left            | Relational comparison.                                                                                                      |
| `<=`     |            14 | Left            | Relational comparison.                                                                                                      |
| `>`      |            14 | Left            | Relational comparison.                                                                                                      |
| `>=`     |            14 | Left            | Relational comparison.                                                                                                      |
| `!=`     |            15 | Left            | Inequality comparison.                                                                                                      |
| `==`     |            15 | Left            | Equality comparison.                                                                                                        |
| `&&`     |            16 | Left            | Logical AND.                                                                                                                |
| `\|\|`   |            17 | Left            | Logical OR.                                                                                                                |
| `<-`     |            18 | Non-associative | Source describes a channel operation; its semantic details remain open.                                                     |
| `?`      |            19 | Right           | Begins a ternary conditional. Conditional then-branch nesting requires parentheses (DEC-056).                               |
| `:`      |            20 | Right           | Conditional separator and binding operator; binding requires a left `#name` operand (DEC-052/096).                          |
| `::`     |            20 | Right           | Reserved; has no valid operands and is diagnosed semantically (DEC-050/074).                                                |
| `%=`     |            21 | Right           | Compound assignment.                                                                                                        |
| `&=`     |            21 | Right           | Compound assignment.                                                                                                        |
| `*=`     |            21 | Right           | Compound assignment.                                                                                                        |
| `+=`     |            21 | Right           | Compound assignment.                                                                                                        |
| `-=`     |            21 | Right           | Compound assignment.                                                                                                        |
| `/=`     |            21 | Right           | Compound assignment.                                                                                                        |
| `::=`    |            21 | Right           | Type-binding operator; requires a left `#name` operand (DEC-052/096).                                                       |
| `:=`     |            21 | Right           | Variable-binding operator; requires a left `#name` operand (DEC-052/096).                                                   |
| `<<=`    |            21 | Right           | Compound assignment.                                                                                                        |
| `=`      |            21 | Right           | Assignment operator; also used as an initializer marker in the selected declaration model.                                  |
| `>>=`    |            21 | Right           | Compound assignment.                                                                                                        |
| `^=`     |            21 | Right           | Compound assignment.                                                                                                        |
| `\|=`    |            21 | Right           | Compound assignment.                                                                                                        |
| `...`    |            22 | Non-associative | Prefix spread: left `EMPTY`, right expression; looser than assignment, tighter than comma (DEC-095).                        |
| `,`      |            23 | Left            | List operator; expressions may be evaluated in parallel, but need not be (DEC-064).                                         |
| `;`      |            24 | Left            | Expression sequence; evaluate the left expression before the right (DEC-051/064/066).                                       |

This table specifies precedence and associativity, not a complete operator
semantics. Prefix/postfix forms use the generic binary operator model with
inserted `EMPTY` operands (DEC-073); semantic legality and several operator
meanings remain open under Q-007/Q-008.
