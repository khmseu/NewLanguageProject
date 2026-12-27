# Production dependency graph: replacement source pair

This graph depicts all 230 entries in the
[production overview](./newlang-production-overview.md), not an approved
grammar or implementation. An arrow points from a production occurrence to
each exact unquoted name in its RHS. Quoted terminals, comments and EBNF
punctuation are excluded; recursive references are included. Repeated mentions
produce one edge per source and target. Names are case-sensitive and `cu_`
prefixes are significant; references can cross the two source files.

Each numbered node corresponds to one source-order inventory occurrence. A
reference to a name with multiple definitions points to all of them, without
choosing one. Nodes labeled **missing production** are referenced but not
defined in either source; `Identifier` and `Literal` are instead labeled
**undefined lexical category**, not asserted to be grammar productions. These
artificial nodes do not provide definitions. In particular, a similarly named
prefixed production is not a definition of an unprefixed reference.

The undefined lexical categories are `Identifier` and `Literal`. The missing
productions are `ImportDeclaration`, `cu_Derivation`, `cu_Lambda`, and
`cu_MixInDeclaration`; `cu_ImportDeclaration` does not define the first.
The seven cross-file edges all originate in `cu_files.ye`:
`cu_FieldOrConstantDeclaration` → `TypeParameters`,
`cu_VariableDeclarator` → `Expression`, `cu_TypeDeclaration` →
`TypeParameters`, `cu_Type` → `TypeArguments`,
`cu_ReferenceTypeDeclaration` → `ClassDeclaration`, and both
`cu_EnumDeclarator` and `cu_SubrangeDeclaration` → `Expression`.

Mermaid class-diagram notation is used only as a directed graph; it does not
imply classes or inheritance. The graph has 6 artificial nodes and
521 distinct directed edges. To keep Markdown previews manageable, the graph
is split by source production number. Each arrow appears once, in its source's
section; referenced targets, including those from other sections, are repeated
as needed. A repeated node represents the same production, not a duplicate
definition. Zooming may still be needed.

### Productions 1–60

```mermaid
classDiagram
    direction LR
    class p1["cu_CompilationUnit (#1)"]
    class p2["cu_PackageName (#2)"]
    class p3["cu_SubPackageName (#3)"]
    class p4["cu_PackageImportsFile (#4)"]
    class p5["cu_RemotePackageDef (#5)"]
    class p6["cu_PackageExportsFile (#6)"]
    class p7["cu_ModuleName (#7)"]
    class p8["cu_ModuleDeclarationFile (#8)"]
    class p9["cu_ContextDeclaration (#9)"]
    class p10["cu_Declaration (#10)"]
    class p11["cu_Modifier (#11)"]
    class p12["cu_BasicDeclaration (#12)"]
    class p13["cu_ImportDeclaration (#13)"]
    class p14["cu_Name (#14)"]
    class p15["cu_FieldOrConstantDeclaration (#15)"]
    class p16["cu_VariableDeclaratorList (#16)"]
    class p17["cu_VariableDeclarator (#17)"]
    class p18["cu_TypeDeclaration (#18)"]
    class p19["cu_Type (#19)"]
    class p20["cu_BasicType (#20)"]
    class p21["cu_ValueTypeDeclaration (#21)"]
    class p22["cu_OrdinalTypeDeclaration (#22)"]
    class p23["cu_ComposedTypeDeclaration (#23)"]
    class p24["cu_ReferenceTypeDeclaration (#24)"]
    class p25["cu_EnumDeclaration (#25)"]
    class p26["cu_EnumDeclaratorList (#26)"]
    class p27["cu_EnumDeclarator (#27)"]
    class p28["cu_SubrangeDeclaration (#28)"]
    class p29["cu_SetDeclaration (#29)"]
    class p30["cu_ArrayDeclaration (#30)"]
    class p31["cu_StructDeclaration (#31)"]
    class p32["cu_DeclarationList (#32)"]
    class p33["ClassDeclaration (#33)"]
    class p34["NormalClassDeclaration (#34)"]
    class p35["ClassModifier (#35)"]
    class p36["TypeParameters (#36)"]
    class p37["TypeParameterList (#37)"]
    class p38["Superclass (#38)"]
    class p39["Superinterfaces (#39)"]
    class p40["InterfaceTypeList (#40)"]
    class p41["ClassBody (#41)"]
    class p42["ClassBodyDeclaration (#42)"]
    class p43["ClassMemberDeclaration (#43)"]
    class p44["FieldDeclaration (#44)"]
    class p45["FieldModifier (#45)"]
    class p46["VariableDeclaratorList (#46)"]
    class p47["VariableDeclarator (#47)"]
    class p48["VariableDeclaratorId (#48)"]
    class p49["VariableInitializer (#49)"]
    class p50["UnannType (#50)"]
    class p51["UnannPrimitiveType (#51)"]
    class p52["UnannReferenceType (#52)"]
    class p53["UnannClassOrInterfaceType (#53)"]
    class p54["UnannClassType (#54)"]
    class p55["UnannInterfaceType (#55)"]
    class p56["UnannTypeVariable (#56)"]
    class p57["UnannArrayType (#57)"]
    class p58["MethodDeclaration (#58)"]
    class p59["MethodModifier (#59)"]
    class p60["MethodHeader (#60)"]
    class p61["Result (#61)"]
    class p62["MethodDeclarator (#62)"]
    class p69["Throws (#69)"]
    class p72["MethodBody (#72)"]
    class p73["InstanceInitializer (#73)"]
    class p74["StaticInitializer (#74)"]
    class p75["ConstructorDeclaration (#75)"]
    class p80["EnumDeclaration (#80)"]
    class p86["InterfaceDeclaration (#86)"]
    class p102["Annotation (#102)"]
    class p111["ArrayInitializer (#111)"]
    class p176["Expression (#176)"]
    class p213["NumericType (#213)"]
    class p218["ClassType (#218)"]
    class p219["InterfaceType (#219)"]
    class p222["Dims (#222)"]
    class p223["TypeParameter (#223)"]
    class p226["TypeArguments (#226)"]
    class m1["Identifier (undefined lexical category)"]
    class m2["ImportDeclaration (missing production)"]
    class m3["Literal (undefined lexical category)"]
    class m4["cu_Derivation (missing production)"]
    class m5["cu_Lambda (missing production)"]
    class m6["cu_MixInDeclaration (missing production)"]
    p1 --> p4
    p1 --> p6
    p1 --> p8
    p2 --> m1
    p3 --> m1
    p4 --> p2
    p4 --> p5
    p5 --> m1
    p5 --> m3
    p6 --> p2
    p6 --> p7
    p7 --> m1
    p7 --> p3
    p8 --> p9
    p8 --> p31
    p9 --> p2
    p9 --> p3
    p10 --> p11
    p10 --> p12
    p12 --> p13
    p12 --> p15
    p12 --> p18
    p13 --> p14
    p14 --> m1
    p14 --> p2
    p15 --> p16
    p15 --> p19
    p15 --> p36
    p16 --> p17
    p17 --> m1
    p17 --> p176
    p18 --> m1
    p18 --> p19
    p18 --> p36
    p19 --> p20
    p19 --> p226
    p20 --> p14
    p20 --> p21
    p20 --> p24
    p21 --> p22
    p21 --> p23
    p22 --> p25
    p22 --> p28
    p23 --> p29
    p23 --> p30
    p23 --> p31
    p24 --> m6
    p24 --> p33
    p25 --> m4
    p25 --> p26
    p25 --> p32
    p26 --> p27
    p27 --> m1
    p27 --> p176
    p28 --> m4
    p28 --> p32
    p28 --> p176
    p29 --> m4
    p29 --> p19
    p29 --> p32
    p30 --> m4
    p30 --> m5
    p30 --> p32
    p31 --> m4
    p31 --> p32
    p32 --> p10
    p33 --> p34
    p33 --> p80
    p34 --> m1
    p34 --> p35
    p34 --> p36
    p34 --> p38
    p34 --> p39
    p34 --> p41
    p35 --> p102
    p36 --> p37
    p37 --> p223
    p38 --> p218
    p39 --> p40
    p40 --> p219
    p41 --> p42
    p42 --> m2
    p42 --> p43
    p42 --> p73
    p42 --> p74
    p42 --> p75
    p43 --> p33
    p43 --> p44
    p43 --> p58
    p43 --> p86
    p44 --> p45
    p44 --> p46
    p44 --> p50
    p45 --> p102
    p46 --> p47
    p47 --> p48
    p47 --> p49
    p48 --> m1
    p48 --> p222
    p49 --> p111
    p49 --> p176
    p50 --> p51
    p50 --> p52
    p51 --> p213
    p52 --> p53
    p52 --> p56
    p52 --> p57
    p53 --> p54
    p53 --> p55
    p54 --> m1
    p54 --> p53
    p54 --> p102
    p54 --> p226
    p55 --> p54
    p56 --> m1
    p57 --> p51
    p57 --> p53
    p57 --> p56
    p57 --> p222
    p58 --> p59
    p58 --> p60
    p58 --> p72
    p59 --> p102
    p60 --> p36
    p60 --> p61
    p60 --> p62
    p60 --> p69
    p60 --> p102
```

### Productions 61–120

```mermaid
classDiagram
    direction LR
    class p33["ClassDeclaration (#33)"]
    class p35["ClassModifier (#35)"]
    class p36["TypeParameters (#36)"]
    class p39["Superinterfaces (#39)"]
    class p40["InterfaceTypeList (#40)"]
    class p41["ClassBody (#41)"]
    class p42["ClassBodyDeclaration (#42)"]
    class p46["VariableDeclaratorList (#46)"]
    class p48["VariableDeclaratorId (#48)"]
    class p49["VariableInitializer (#49)"]
    class p50["UnannType (#50)"]
    class p60["MethodHeader (#60)"]
    class p61["Result (#61)"]
    class p62["MethodDeclarator (#62)"]
    class p63["FormalParameterList (#63)"]
    class p64["FormalParameters (#64)"]
    class p65["FormalParameter (#65)"]
    class p66["VariableModifier (#66)"]
    class p67["LastFormalParameter (#67)"]
    class p68["ReceiverParameter (#68)"]
    class p69["Throws (#69)"]
    class p70["ExceptionTypeList (#70)"]
    class p71["ExceptionType (#71)"]
    class p72["MethodBody (#72)"]
    class p73["InstanceInitializer (#73)"]
    class p74["StaticInitializer (#74)"]
    class p75["ConstructorDeclaration (#75)"]
    class p76["ConstructorModifier (#76)"]
    class p77["ConstructorDeclarator (#77)"]
    class p78["ConstructorBody (#78)"]
    class p79["ExplicitConstructorInvocation (#79)"]
    class p80["EnumDeclaration (#80)"]
    class p81["EnumBody (#81)"]
    class p82["EnumConstantList (#82)"]
    class p83["EnumConstant (#83)"]
    class p84["EnumConstantModifier (#84)"]
    class p85["EnumBodyDeclarations (#85)"]
    class p86["InterfaceDeclaration (#86)"]
    class p87["NormalInterfaceDeclaration (#87)"]
    class p88["InterfaceModifier (#88)"]
    class p89["ExtendsInterfaces (#89)"]
    class p90["InterfaceBody (#90)"]
    class p91["InterfaceMemberDeclaration (#91)"]
    class p92["ConstantDeclaration (#92)"]
    class p93["ConstantModifier (#93)"]
    class p94["InterfaceMethodDeclaration (#94)"]
    class p95["InterfaceMethodModifier (#95)"]
    class p96["AnnotationTypeDeclaration (#96)"]
    class p97["AnnotationTypeBody (#97)"]
    class p98["AnnotationTypeMemberDeclaration (#98)"]
    class p99["AnnotationTypeElementDeclaration (#99)"]
    class p100["AnnotationTypeElementModifier (#100)"]
    class p101["DefaultValue (#101)"]
    class p102["Annotation (#102)"]
    class p103["NormalAnnotation (#103)"]
    class p104["ElementValuePairList (#104)"]
    class p105["ElementValuePair (#105)"]
    class p106["ElementValue (#106)"]
    class p107["ElementValueArrayInitializer (#107)"]
    class p108["ElementValueList (#108)"]
    class p109["MarkerAnnotation (#109)"]
    class p110["SingleElementAnnotation (#110)"]
    class p111["ArrayInitializer (#111)"]
    class p112["VariableInitializerList (#112)"]
    class p113["Block (#113)"]
    class p114["BlockStatements (#114)"]
    class p115["BlockStatement (#115)"]
    class p116["LocalVariableDeclarationStatement (#116)"]
    class p117["LocalVariableDeclaration (#117)"]
    class p118["Statement (#118)"]
    class p119["StatementNoShortIf (#119)"]
    class p120["StatementWithoutTrailingSubstatement (#120)"]
    class p121["EmptyStatement (#121)"]
    class p122["LabeledStatement (#122)"]
    class p123["LabeledStatementNoShortIf (#123)"]
    class p124["ExpressionStatement (#124)"]
    class p126["IfThenStatement (#126)"]
    class p127["IfThenElseStatement (#127)"]
    class p128["IfThenElseStatementNoShortIf (#128)"]
    class p129["AssertStatement (#129)"]
    class p130["SwitchStatement (#130)"]
    class p136["WhileStatement (#136)"]
    class p137["WhileStatementNoShortIf (#137)"]
    class p138["DoStatement (#138)"]
    class p139["ForStatement (#139)"]
    class p140["ForStatementNoShortIf (#140)"]
    class p148["BreakStatement (#148)"]
    class p149["ContinueStatement (#149)"]
    class p150["ReturnStatement (#150)"]
    class p151["ThrowStatement (#151)"]
    class p152["SynchronizedStatement (#152)"]
    class p153["TryStatement (#153)"]
    class p163["Primary (#163)"]
    class p170["ArgumentList (#170)"]
    class p185["ConditionalExpression (#185)"]
    class p204["TypeName (#204)"]
    class p206["ExpressionName (#206)"]
    class p209["SimpleTypeName (#209)"]
    class p218["ClassType (#218)"]
    class p220["TypeVariable (#220)"]
    class p222["Dims (#222)"]
    class p226["TypeArguments (#226)"]
    class m1["Identifier (undefined lexical category)"]
    p61 --> p50
    p62 --> m1
    p62 --> p63
    p62 --> p222
    p63 --> p64
    p63 --> p67
    p64 --> p65
    p64 --> p68
    p65 --> p48
    p65 --> p50
    p65 --> p66
    p66 --> p102
    p67 --> p48
    p67 --> p50
    p67 --> p65
    p67 --> p66
    p67 --> p102
    p68 --> m1
    p68 --> p50
    p68 --> p102
    p69 --> p70
    p70 --> p71
    p71 --> p218
    p71 --> p220
    p72 --> p113
    p73 --> p113
    p74 --> p113
    p75 --> p69
    p75 --> p76
    p75 --> p77
    p75 --> p78
    p76 --> p102
    p77 --> p36
    p77 --> p63
    p77 --> p209
    p78 --> p79
    p78 --> p114
    p79 --> p163
    p79 --> p170
    p79 --> p206
    p79 --> p226
    p80 --> m1
    p80 --> p35
    p80 --> p39
    p80 --> p81
    p81 --> p82
    p81 --> p85
    p82 --> p83
    p83 --> m1
    p83 --> p41
    p83 --> p84
    p83 --> p170
    p84 --> p102
    p85 --> p42
    p86 --> p87
    p86 --> p96
    p87 --> m1
    p87 --> p36
    p87 --> p88
    p87 --> p89
    p87 --> p90
    p88 --> p102
    p89 --> p40
    p90 --> p91
    p91 --> p33
    p91 --> p86
    p91 --> p92
    p91 --> p94
    p92 --> p46
    p92 --> p50
    p92 --> p93
    p93 --> p102
    p94 --> p60
    p94 --> p72
    p94 --> p95
    p95 --> p102
    p96 --> m1
    p96 --> p88
    p96 --> p97
    p97 --> p98
    p98 --> p33
    p98 --> p86
    p98 --> p92
    p98 --> p99
    p99 --> m1
    p99 --> p50
    p99 --> p100
    p99 --> p101
    p99 --> p222
    p100 --> p102
    p101 --> p106
    p102 --> p103
    p102 --> p109
    p102 --> p110
    p103 --> p104
    p103 --> p204
    p104 --> p105
    p105 --> m1
    p105 --> p106
    p106 --> p102
    p106 --> p107
    p106 --> p185
    p107 --> p108
    p108 --> p106
    p109 --> p204
    p110 --> p106
    p110 --> p204
    p111 --> p112
    p112 --> p49
    p113 --> p114
    p114 --> p115
    p115 --> p33
    p115 --> p116
    p115 --> p118
    p116 --> p117
    p117 --> p46
    p117 --> p50
    p117 --> p66
    p118 --> p120
    p118 --> p122
    p118 --> p126
    p118 --> p127
    p118 --> p136
    p118 --> p139
    p119 --> p120
    p119 --> p123
    p119 --> p128
    p119 --> p137
    p119 --> p140
    p120 --> p113
    p120 --> p121
    p120 --> p124
    p120 --> p129
    p120 --> p130
    p120 --> p138
    p120 --> p148
    p120 --> p149
    p120 --> p150
    p120 --> p151
    p120 --> p152
    p120 --> p153
```

### Productions 121–180

```mermaid
classDiagram
    direction LR
    class p41["ClassBody (#41)"]
    class p48["VariableDeclaratorId (#48)"]
    class p50["UnannType (#50)"]
    class p54["UnannClassType (#54)"]
    class p63["FormalParameterList (#63)"]
    class p66["VariableModifier (#66)"]
    class p102["Annotation (#102)"]
    class p111["ArrayInitializer (#111)"]
    class p113["Block (#113)"]
    class p114["BlockStatements (#114)"]
    class p117["LocalVariableDeclaration (#117)"]
    class p118["Statement (#118)"]
    class p119["StatementNoShortIf (#119)"]
    class p121["EmptyStatement (#121)"]
    class p122["LabeledStatement (#122)"]
    class p123["LabeledStatementNoShortIf (#123)"]
    class p124["ExpressionStatement (#124)"]
    class p125["StatementExpression (#125)"]
    class p126["IfThenStatement (#126)"]
    class p127["IfThenElseStatement (#127)"]
    class p128["IfThenElseStatementNoShortIf (#128)"]
    class p129["AssertStatement (#129)"]
    class p130["SwitchStatement (#130)"]
    class p131["SwitchBlock (#131)"]
    class p132["SwitchBlockStatementGroup (#132)"]
    class p133["SwitchLabels (#133)"]
    class p134["SwitchLabel (#134)"]
    class p135["EnumConstantName (#135)"]
    class p136["WhileStatement (#136)"]
    class p137["WhileStatementNoShortIf (#137)"]
    class p138["DoStatement (#138)"]
    class p139["ForStatement (#139)"]
    class p140["ForStatementNoShortIf (#140)"]
    class p141["BasicForStatement (#141)"]
    class p142["BasicForStatementNoShortIf (#142)"]
    class p143["ForInit (#143)"]
    class p144["ForUpdate (#144)"]
    class p145["StatementExpressionList (#145)"]
    class p146["EnhancedForStatement (#146)"]
    class p147["EnhancedForStatementNoShortIf (#147)"]
    class p148["BreakStatement (#148)"]
    class p149["ContinueStatement (#149)"]
    class p150["ReturnStatement (#150)"]
    class p151["ThrowStatement (#151)"]
    class p152["SynchronizedStatement (#152)"]
    class p153["TryStatement (#153)"]
    class p154["Catches (#154)"]
    class p155["CatchClause (#155)"]
    class p156["CatchFormalParameter (#156)"]
    class p157["CatchType (#157)"]
    class p158["Finally (#158)"]
    class p159["TryWithResourcesStatement (#159)"]
    class p160["ResourceSpecification (#160)"]
    class p161["ResourceList (#161)"]
    class p162["Resource (#162)"]
    class p163["Primary (#163)"]
    class p164["PrimaryNoNewArray (#164)"]
    class p165["ClassInstanceCreationExpression (#165)"]
    class p166["TypeArgumentsOrDiamond (#166)"]
    class p167["FieldAccess (#167)"]
    class p168["ArrayAccess (#168)"]
    class p169["MethodInvocation (#169)"]
    class p170["ArgumentList (#170)"]
    class p171["MethodReference (#171)"]
    class p172["ArrayCreationExpression (#172)"]
    class p173["DimExprs (#173)"]
    class p174["DimExpr (#174)"]
    class p175["ConstantExpression (#175)"]
    class p176["Expression (#176)"]
    class p177["LambdaExpression (#177)"]
    class p178["LambdaParameters (#178)"]
    class p179["InferredFormalParameterList (#179)"]
    class p180["LambdaBody (#180)"]
    class p181["AssignmentExpression (#181)"]
    class p182["Assignment (#182)"]
    class p197["PreIncrementExpression (#197)"]
    class p198["PreDecrementExpression (#198)"]
    class p201["PostIncrementExpression (#201)"]
    class p202["PostDecrementExpression (#202)"]
    class p204["TypeName (#204)"]
    class p206["ExpressionName (#206)"]
    class p207["MethodName (#207)"]
    class p212["PrimitiveType (#212)"]
    class p216["ReferenceType (#216)"]
    class p217["ClassOrInterfaceType (#217)"]
    class p218["ClassType (#218)"]
    class p221["ArrayType (#221)"]
    class p222["Dims (#222)"]
    class p226["TypeArguments (#226)"]
    class m1["Identifier (undefined lexical category)"]
    class m3["Literal (undefined lexical category)"]
    p122 --> m1
    p122 --> p118
    p123 --> m1
    p123 --> p119
    p124 --> p125
    p125 --> p165
    p125 --> p169
    p125 --> p182
    p125 --> p197
    p125 --> p198
    p125 --> p201
    p125 --> p202
    p126 --> p118
    p126 --> p176
    p127 --> p118
    p127 --> p119
    p127 --> p176
    p128 --> p119
    p128 --> p176
    p129 --> p176
    p130 --> p131
    p130 --> p176
    p131 --> p132
    p131 --> p134
    p132 --> p114
    p132 --> p133
    p133 --> p134
    p134 --> p135
    p134 --> p175
    p135 --> m1
    p136 --> p118
    p136 --> p176
    p137 --> p119
    p137 --> p176
    p138 --> p118
    p138 --> p176
    p139 --> p141
    p139 --> p146
    p140 --> p142
    p140 --> p147
    p141 --> p118
    p141 --> p143
    p141 --> p144
    p141 --> p176
    p142 --> p119
    p142 --> p143
    p142 --> p144
    p142 --> p176
    p143 --> p117
    p143 --> p145
    p144 --> p145
    p145 --> p125
    p146 --> p48
    p146 --> p50
    p146 --> p66
    p146 --> p118
    p146 --> p176
    p147 --> p48
    p147 --> p50
    p147 --> p66
    p147 --> p119
    p147 --> p176
    p148 --> m1
    p149 --> m1
    p150 --> p176
    p151 --> p176
    p152 --> p113
    p152 --> p176
    p153 --> p113
    p153 --> p154
    p153 --> p158
    p153 --> p159
    p154 --> p155
    p155 --> p113
    p155 --> p156
    p156 --> p48
    p156 --> p66
    p156 --> p157
    p157 --> p54
    p157 --> p218
    p158 --> p113
    p159 --> p113
    p159 --> p154
    p159 --> p158
    p159 --> p160
    p160 --> p161
    p161 --> p162
    p162 --> p48
    p162 --> p50
    p162 --> p66
    p162 --> p176
    p163 --> p164
    p163 --> p172
    p164 --> m3
    p164 --> p165
    p164 --> p167
    p164 --> p168
    p164 --> p169
    p164 --> p171
    p164 --> p176
    p164 --> p204
    p165 --> m1
    p165 --> p41
    p165 --> p102
    p165 --> p163
    p165 --> p166
    p165 --> p170
    p165 --> p206
    p165 --> p226
    p166 --> p226
    p167 --> m1
    p167 --> p163
    p167 --> p204
    p168 --> p164
    p168 --> p176
    p168 --> p206
    p169 --> m1
    p169 --> p163
    p169 --> p170
    p169 --> p204
    p169 --> p206
    p169 --> p207
    p169 --> p226
    p170 --> p176
    p171 --> m1
    p171 --> p163
    p171 --> p204
    p171 --> p206
    p171 --> p216
    p171 --> p218
    p171 --> p221
    p171 --> p226
    p172 --> p111
    p172 --> p173
    p172 --> p212
    p172 --> p217
    p172 --> p222
    p173 --> p174
    p174 --> p102
    p174 --> p176
    p175 --> p176
    p176 --> p177
    p176 --> p181
    p177 --> p178
    p177 --> p180
    p178 --> m1
    p178 --> p63
    p178 --> p179
    p179 --> m1
    p180 --> p113
    p180 --> p176
```

### Productions 181–230

```mermaid
classDiagram
    direction LR
    class p102["Annotation (#102)"]
    class p163["Primary (#163)"]
    class p167["FieldAccess (#167)"]
    class p168["ArrayAccess (#168)"]
    class p176["Expression (#176)"]
    class p177["LambdaExpression (#177)"]
    class p181["AssignmentExpression (#181)"]
    class p182["Assignment (#182)"]
    class p183["LeftHandSide (#183)"]
    class p184["AssignmentOperator (#184)"]
    class p185["ConditionalExpression (#185)"]
    class p186["ConditionalOrExpression (#186)"]
    class p187["ConditionalAndExpression (#187)"]
    class p188["InclusiveOrExpression (#188)"]
    class p189["ExclusiveOrExpression (#189)"]
    class p190["AndExpression (#190)"]
    class p191["EqualityExpression (#191)"]
    class p192["RelationalExpression (#192)"]
    class p193["ShiftExpression (#193)"]
    class p194["AdditiveExpression (#194)"]
    class p195["MultiplicativeExpression (#195)"]
    class p196["UnaryExpression (#196)"]
    class p197["PreIncrementExpression (#197)"]
    class p198["PreDecrementExpression (#198)"]
    class p199["UnaryExpressionNotPlusMinus (#199)"]
    class p200["PostfixExpression (#200)"]
    class p201["PostIncrementExpression (#201)"]
    class p202["PostDecrementExpression (#202)"]
    class p203["CastExpression (#203)"]
    class p204["TypeName (#204)"]
    class p205["PackageOrTypeName (#205)"]
    class p206["ExpressionName (#206)"]
    class p207["MethodName (#207)"]
    class p208["AmbiguousName (#208)"]
    class p209["SimpleTypeName (#209)"]
    class p210["TypeParameterModifier (#210)"]
    class p211["Type (#211)"]
    class p212["PrimitiveType (#212)"]
    class p213["NumericType (#213)"]
    class p214["IntegralType (#214)"]
    class p215["FloatingPointType (#215)"]
    class p216["ReferenceType (#216)"]
    class p217["ClassOrInterfaceType (#217)"]
    class p218["ClassType (#218)"]
    class p219["InterfaceType (#219)"]
    class p220["TypeVariable (#220)"]
    class p221["ArrayType (#221)"]
    class p222["Dims (#222)"]
    class p223["TypeParameter (#223)"]
    class p224["TypeBound (#224)"]
    class p225["AdditionalBound (#225)"]
    class p226["TypeArguments (#226)"]
    class p227["TypeArgumentList (#227)"]
    class p228["TypeArgument (#228)"]
    class p229["Wildcard (#229)"]
    class p230["WildcardBounds (#230)"]
    class m1["Identifier (undefined lexical category)"]
    p181 --> p182
    p181 --> p185
    p182 --> p176
    p182 --> p183
    p182 --> p184
    p183 --> p167
    p183 --> p168
    p183 --> p206
    p185 --> p176
    p185 --> p185
    p185 --> p186
    p186 --> p186
    p186 --> p187
    p187 --> p187
    p187 --> p188
    p188 --> p188
    p188 --> p189
    p189 --> p189
    p189 --> p190
    p190 --> p190
    p190 --> p191
    p191 --> p191
    p191 --> p192
    p192 --> p192
    p192 --> p193
    p192 --> p216
    p193 --> p193
    p193 --> p194
    p194 --> p194
    p194 --> p195
    p195 --> p195
    p195 --> p196
    p196 --> p196
    p196 --> p197
    p196 --> p198
    p196 --> p199
    p197 --> p196
    p198 --> p196
    p199 --> p196
    p199 --> p200
    p199 --> p203
    p200 --> p163
    p200 --> p201
    p200 --> p202
    p200 --> p206
    p201 --> p200
    p202 --> p200
    p203 --> p177
    p203 --> p196
    p203 --> p199
    p203 --> p212
    p203 --> p216
    p203 --> p225
    p204 --> m1
    p204 --> p205
    p205 --> m1
    p205 --> p205
    p206 --> m1
    p206 --> p208
    p207 --> m1
    p208 --> m1
    p208 --> p208
    p209 --> m1
    p210 --> p102
    p211 --> p212
    p211 --> p216
    p212 --> p102
    p212 --> p213
    p213 --> p214
    p213 --> p215
    p216 --> p217
    p216 --> p220
    p216 --> p221
    p217 --> p218
    p217 --> p219
    p218 --> m1
    p218 --> p102
    p218 --> p217
    p218 --> p226
    p219 --> p218
    p220 --> m1
    p220 --> p102
    p221 --> p212
    p221 --> p217
    p221 --> p220
    p221 --> p222
    p222 --> p102
    p223 --> m1
    p223 --> p210
    p223 --> p224
    p224 --> p217
    p224 --> p220
    p224 --> p225
    p225 --> p219
    p226 --> p227
    p227 --> p228
    p228 --> p216
    p228 --> p229
    p229 --> p102
    p229 --> p230
    p230 --> p216
```

## Reproducible verification

From the repository root, run the checker below. It compares the source occurrences and links,
verbatim blocks, the 198 reused Java-source dispositions against the previous
inventory (Git blob `2b9ad96477be31cf8d2d439d3e39b4e7edd63974`), D/U markers,
graph nodes, section boundaries, and all edges. It checks that every disposition
is present, not its semantic correctness; it does not render Mermaid.

````sh
python3 <<'PY'
from pathlib import Path
from collections import Counter, defaultdict
import re
import subprocess

sources = []
for file in ("cu_files.ye", "javatypes.ye"):
    lines = Path("Proposals", file).read_text().splitlines()
    for pos, name in enumerate(lines):
        if not re.fullmatch(r"[A-Za-z_]\w*", name):
            continue
        if pos + 1 == len(lines) or not lines[pos + 1].startswith(":"):
            continue
        end = pos + 1
        while end < len(lines) and lines[end] != ";":
            end += 1
        assert end < len(lines), (file, pos + 1)
        sources.append((file, pos + 1, name, "\n".join(lines[pos:end + 1])))

overview = Path("docs/newlang-production-overview.md").read_text()
entry_pattern = (
    r"### (\d+)\. `([^`]+)` — ([^\n]+)\n\n"
    r"\[`([^`]+)`, line (\d+)\]\(\.\./Proposals/([^#)]+)#L(\d+)\)\n\n"
    r"\*\*Disposition:\*\* ([^\n]+)\n\n```text\n(.*?)\n```"
)
entries = re.findall(entry_pattern, overview, re.S)
assert len(entries) == len(sources) == len(re.findall(r"(?m)^### \d+\.", overview))
old = subprocess.check_output(
    ["git", "show", "2b9ad96477be31cf8d2d439d3e39b4e7edd63974"], text=True
)
old_entries = re.findall(
    r"(?ms)^### \d+\. `([^`]+)` — ([^\n]+)\n.*?```text\n(.*?)\n```", old
)
def source_tokens(body):
    return tuple(re.findall(r"'(?:\\.|[^'\\])*'|[A-Za-z_]\w*|[^\s]", body))
old_rules = {(name, status.split(" / ")[0], source_tokens(body))
             for name, status, body in old_entries}
names = defaultdict(list)
for i, (_, _, name, _) in enumerate(sources, 1):
    names[name].append("p" + str(i))

def references(body):
    rhs = body.split("\n", 1)[1]
    words = set()
    i = 0
    while i < len(rhs):
        if rhs.startswith("/*", i):
            i = rhs.index("*/", i + 2) + 2
        elif rhs[i] in "'\"":
            quote = rhs[i]
            i += 1
            while rhs[i] != quote:
                i += 2 if rhs[i] == "\\" else 1
            i += 1
        elif rhs[i].isalpha() or rhs[i] == "_":
            start = i
            i += 1
            while i < len(rhs) and (rhs[i].isalnum() or rhs[i] == "_"):
                i += 1
            words.add(rhs[start:i])
        else:
            i += 1
    return words

refs = [references(body) for _, _, _, body in sources]
incoming = {r for (_, _, name, _), rs in zip(sources, refs) for r in rs if r != name}
undefined = {r for rs in refs for r in rs if r not in names}
graph = Path("docs/newlang-production-dependencies.md").read_text()
sections = re.findall(
    r"### Productions (\d+)–(\d+)\n\n```mermaid\n(.*?)\n```",
    graph, re.S
)
assert [(int(start), int(end)) for start, end, _ in sections] == [
    (1, 60), (61, 120), (121, 180), (181, 230)
]
nodes = re.findall(r'(?m)^    class ([pm]\d+)\["([^"]+)"\]$', graph)
node_map = {}
for node, label in nodes:
    assert node not in node_map or node_map[node] == label
    node_map[node] = label
assert len(node_map) == len(sources) + len(undefined)
missing = {}
for node, label in nodes:
    if node.startswith("m"):
        name, kind = label.rsplit(" (", 1)
        expected = "undefined lexical category)" if name in {"Identifier", "Literal"} else "missing production)"
        assert kind == expected
        missing[name] = node
assert set(missing) == undefined
edges = set()
for i, (src, entry, rs) in enumerate(zip(sources, entries, refs), 1):
    file, line, name, body = src
    number, title, status, link, link_line, url, url_line, note, block = entry
    assert (int(number), title, link, int(link_line), url, int(url_line), block) == (
        i, name, file, line, file, line, body), (i, name)
    flags = status.split(" / ")
    assert flags[0] in {"M", "O", "J"} and note.strip()
    assert set(flags) <= {"M", "O", "J", "D", "U"} and len(flags) == len(set(flags))
    assert ("D" in flags) == (len(names[name]) > 1)
    assert ("U" in flags) == (name not in incoming)
    assert flags[0] != "M" or "[Model-level only](#purpose-and-status)" in note
    if file == "javatypes.ye":
        assert (name, flags[0], source_tokens(body)) in old_rules, name
    assert node_map["p" + str(i)] == f"{name} (#{i})"
    for ref in rs:
        targets = names[ref] if ref in names else [missing[ref]]
        edges.update(("p" + str(i), target) for target in targets)
actual = re.findall(r"(?m)^    ([pm]\d+) --> ([pm]\d+)$", graph)
assert len(actual) == len(set(actual)) and set(actual) == edges
for start, end, section in sections:
    section_nodes = dict(re.findall(
        r'(?m)^    class ([pm]\d+)\["([^"]+)"\]$', section
    ))
    section_edges = re.findall(r"(?m)^    ([pm]\d+) --> ([pm]\d+)$", section)
    assert all(int(start) <= int(a[1:]) <= int(end) for a, _ in section_edges)
    required_nodes = {f"p{i}" for i in range(int(start), int(end) + 1)}
    required_nodes.update(b for _, b in section_edges)
    assert set(section_nodes) == required_nodes
cross = [(a, b) for a, b in edges if b.startswith("p") and
         sources[int(a[1:]) - 1][0] != sources[int(b[1:]) - 1][0]]
print("Sources:", dict(Counter(file for file, _, _, _ in sources)))
print("Entries:", len(sources), "distinct names:", len(names))
print("Duplicates:", sorted(n for n, ids in names.items() if len(ids) > 1))
print("Unreferenced:", sorted(set(names) - incoming))
print("Undefined:", sorted(undefined))
print("Edges:", len(edges), "cross-file edges:", len(cross))
PY
````
