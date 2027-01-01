import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

type GrammarNode =
  | { kind: "terminal" | "reference" | "special"; value: string }
  | { kind: "sequence" | "choice"; children: GrammarNode[] }
  | { kind: "optional" | "repeat"; child: GrammarNode };

const source = readFileSync(
  new URL("../docs/design-research/Experimental.ebnf", import.meta.url),
  "utf8",
).replace(/\(\*[\s\S]*?\*\)/g, "");
const matches = [...source.matchAll(/^([A-Za-z_][A-Za-z0-9_]*)\s*=/gm)];
const rules = new Map(
  matches.map((match, index) => [
    match[1]!,
    source.slice(
      match.index + match[0].length,
      matches[index + 1]?.index ?? source.length,
    ).trim().replace(/;\s*$/, ""),
  ]),
);

function parseRule(text: string): GrammarNode {
  const tokens: string[] = [];
  const pattern = /\s+|,|'[^']*'|"[^"]*"|\?[^?]*\?|[A-Za-z_][A-Za-z0-9_]*|[()[\]{}|]/gy;
  for (let offset = 0; offset < text.length;) {
    pattern.lastIndex = offset;
    const match = pattern.exec(text);
    if (!match) throw new Error(`Unexpected EBNF at ${offset} in ${text}`);
    if (!/^(?:\s+|,)$/.test(match[0])) tokens.push(match[0]);
    offset = pattern.lastIndex;
  }
  let position = 0;
  const choice = (): GrammarNode => {
    const children = [sequence()];
    while (tokens[position] === "|") {
      position++;
      children.push(sequence());
    }
    return children.length === 1 ? children[0]! : { kind: "choice", children };
  };
  const sequence = (): GrammarNode => {
    const children: GrammarNode[] = [];
    while (position < tokens.length && !["|", ")", "]", "}"].includes(tokens[position]!)) {
      const token = tokens[position++]!;
      if (token === "(" || token === "[" || token === "{") {
        const child = choice();
        const close = token === "(" ? ")" : token === "[" ? "]" : "}";
        if (tokens[position++] !== close) throw new Error(`Missing ${close} in ${text}`);
        children.push(token === "(" ? child : {
          kind: token === "[" ? "optional" : "repeat",
          child,
        });
      } else if (token.startsWith("'") || token.startsWith('"')) {
        children.push({ kind: "terminal", value: token.slice(1, -1) });
      } else if (token.startsWith("?")) {
        children.push({ kind: "special", value: token.slice(1, -1).trim() });
      } else {
        children.push({ kind: "reference", value: token });
      }
    }
    return children.length === 1 ? children[0]! : { kind: "sequence", children };
  };
  const result = choice();
  if (position !== tokens.length) throw new Error(`Unexpected token in ${text}`);
  return result;
}

// Evaluate the actual EBNF rules to a fixed point, including left recursion.
// Stubs represent unrelated productions with one explicitly named input token.
function accepts(
  start: string,
  input: string[],
  stubs: Record<string, string[]>,
  lineBreakBefore: readonly number[] = [],
  ambientContext = false,
): boolean {
  const parsed = new Map<string, GrammarNode>();
  const pending = [start];
  while (pending.length) {
    const name = pending.pop()!;
    if (parsed.has(name) || name in stubs) continue;
    const text = rules.get(name);
    if (!text) throw new Error(`Undefined production ${name}`);
    const node = parseRule(text);
    parsed.set(name, node);
    const visit = (part: GrammarNode): void => {
      if (part.kind === "reference") pending.push(part.value);
      else if (part.kind === "choice" || part.kind === "sequence") part.children.forEach(visit);
      else if (part.kind === "optional" || part.kind === "repeat") visit(part.child);
    };
    visit(node);
  }
  const chart = new Map<string, Set<number>>();
  const key = (name: string, offset: number): string => `${name}:${offset}`;
  const evaluate = (node: GrammarNode, offset: number): Set<number> => {
    if (node.kind === "terminal") {
      return new Set(input[offset] === node.value ? [offset + 1] : []);
    }
    if (node.kind === "special") {
      if (node.value === "ambient declaration context") {
        return new Set(ambientContext ? [offset] : []);
      }
      if (node.value === "binding identifier is valid in the current context"
        || node.value === "identifier reference is valid in the current context") {
        return new Set(["if", "for", "super", "new", "import", "this"].includes(input[offset] ?? "") ? [] : [offset]);
      }
      if (node.value === "tuple element label is valid in the current context") {
        return new Set(input[offset] === "if" ? [] : [offset]);
      }
      if (node.value === "TypeScript type-argument follow and lookahead restrictions") {
        const token = input[offset];
        return new Set(["<", ">", "+", "-"].includes(token ?? "")
          || (["!", "["].includes(token ?? "") && !lineBreakBefore.includes(offset)) ? [] : [offset]);
      }
      if (node.value === "instantiation expression is not directly followed by a property access") {
        const token = input[offset];
        return new Set(token === "." || (token === "?." && !["args", "["].includes(input[offset + 1] ?? ""))
          ? [] : [offset]);
      }
      if (/^no[ _]line[ _]terminator[ _]here$/.test(node.value)) {
        return new Set(lineBreakBefore.includes(offset) ? [] : [offset]);
      }
      if (node.value === "line terminator between type members") {
        return new Set(lineBreakBefore.includes(offset) ? [offset] : []);
      }
      if (node.value === "automatic semicolon insertion") {
        return new Set(input[offset] === "<ASI>" ? [offset + 1] : []);
      }
      if (node.value.startsWith("Unicode")) {
        return new Set(input[offset] === `<${node.value}>` ? [offset + 1] : []);
      }
      if (node.value.startsWith("escaped code point is valid")) return new Set([offset]);
      if (node.value.startsWith("source character except")) {
        const character = input[offset];
        const quote = node.value.includes("double quote") ? '"' : "'";
        return new Set(character?.length === 1 && ![quote, "\\", "\r", "\n"].includes(character)
          ? [offset + 1] : []);
      }
      if (node.value === "next code point is not a decimal digit") {
        return new Set(/^[0-9]$/.test(input[offset] ?? "") ? [] : [offset]);
      }
      if (node.value === "next code point is not opening brace") {
        return new Set(input[offset] === "{" ? [] : [offset]);
      }
      if (node.value === "template source character") {
        const character = input[offset];
        return new Set(character?.length === 1 && !["`", "\\", "$", "\r", "\n", "\u2028", "\u2029"].includes(character)
          ? [offset + 1] : []);
      }
      if (node.value === "non-escape character") {
        const character = input[offset];
        return new Set(character?.length === 1 && !/['"\\bfnrtv0-9xu\r\n\u2028\u2029]/.test(character)
          ? [offset + 1] : []);
      }
      if (node.value === "code point value at most 10FFFF") return new Set([offset]);
      if (node.value === "LineTerminatorSequence" || node.value === "legacy decimal escape sequence") {
        return new Set(input[offset] === `<${node.value}>` ? [offset + 1] : []);
      }
      if (node.value === "NotEscapeSequence in a tagged template") {
        return new Set(input[offset] === `<${node.value}>` ? [offset + 1] : []);
      }
      if (node.value.startsWith("regular expression ")) {
        const character = input[offset];
        const excluded = node.value === "regular expression first character"
          ? ["*", "\\", "/", "["]
          : node.value === "regular expression character"
            ? ["\\", "/", "["]
            : node.value === "regular expression class character"
              ? ["]", "\\"]
              : [];
        return new Set(character?.length === 1
          && ![...excluded, "\r", "\n", "\u2028", "\u2029"].includes(character)
          ? [offset + 1] : []);
      }
      throw new Error(`Unmodeled special sequence: ${node.value}`);
    }
    if (node.kind === "reference") {
      const stub = stubs[node.value];
      return stub ? new Set(stub.includes(input[offset] ?? "") ? [offset + 1] : [])
        : new Set(chart.get(key(node.value, offset)));
    }
    if (node.kind === "choice") {
      return new Set(node.children.flatMap((child) => [...evaluate(child, offset)]));
    }
    if (node.kind === "sequence") {
      return node.children.reduce(
        (positions, child) => new Set([...positions].flatMap((pos) => [...evaluate(child, pos)])),
        new Set([offset]),
      );
    }
    if (node.kind === "optional" || node.kind === "repeat") {
      const positions = new Set([offset]);
      let frontier = [offset];
      do {
        const next = new Set(frontier.flatMap((pos) => [...evaluate(node.child, pos)]));
        frontier = [...next].filter((pos) => !positions.has(pos));
        frontier.forEach((pos) => positions.add(pos));
      } while (node.kind === "repeat" && frontier.length);
      return positions;
    }
    throw new Error("Unrecognized grammar node");
  };
  let changed: boolean;
  do {
    changed = false;
    for (const [name, node] of parsed) {
      for (let offset = 0; offset <= input.length; offset++) {
        const entry = chart.get(key(name, offset)) ?? new Set<number>();
        for (const end of evaluate(node, offset)) {
          if (!entry.has(end)) {
            entry.add(end);
            changed = true;
          }
        }
        chart.set(key(name, offset), entry);
      }
    }
  } while (changed);
  return chart.get(key(start, 0))?.has(input.length) ?? false;
}

describe("experimental TypeScript grammar derivations", () => {
  it("requires a same-line star and an operand for delegated yield", () => {
    const stubs = { assignment_expression: ["value"] };
    expect(accepts("yield_expression", ["yield", "*", "value"], stubs)).toBe(true);
    expect(accepts("yield_expression", ["yield", "*", "value"], stubs, [2])).toBe(true);
    expect(accepts("yield_expression", ["yield", "*"], stubs)).toBe(false);
    expect(accepts("yield_expression", ["yield", "*", "value"], stubs, [1])).toBe(false);
  });

  it("does not attach a yield operand across a line terminator", () => {
    const stubs = { assignment_expression: ["value"] };
    expect(accepts("yield_expression", ["yield"], stubs)).toBe(true);
    expect(accepts("yield_expression", ["yield"], stubs, [1])).toBe(true);
    expect(accepts("yield_expression", ["yield", "value"], stubs)).toBe(true);
    expect(accepts("yield_expression", ["yield", "value"], stubs, [1])).toBe(false);
  });

  it("rejects tagged templates in optional chains while preserving ordinary tags", () => {
    const stubs = {
      primary_expression: ["base", "parenthesized"], arguments: ["args"], expression: ["index"],
      identifier_name: ["field"], private_identifier: ["#field"], template_literal: ["template"],
      type_arguments: ["typeargs"], import_call_arguments: ["importargs"],
    };
    expect(accepts("left_hand_side_expression", ["base", "?.", "field", "template"], stubs)).toBe(false);
    expect(accepts("left_hand_side_expression", ["base", "?.", "args", "template"], stubs)).toBe(false);
    expect(accepts("left_hand_side_expression", ["base", "?.", "field", "typeargs", "template"], stubs)).toBe(false);
    expect(accepts("left_hand_side_expression", ["base", "template"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["base", "args", "template"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["base", "typeargs", "template"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["base", "args", "typeargs", "template"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["parenthesized", "template"], stubs)).toBe(true);
  });

  it("derives instantiation after optional calls and property access", () => {
    const stubs = {
      primary_expression: ["callee"], arguments: ["args"], expression: ["index"],
      identifier_name: ["field"], private_identifier: ["#field"], template_literal: ["template"],
      type_arguments: ["typeargs"], import_call_arguments: ["importargs"],
    };
    expect(accepts("left_hand_side_expression", ["callee", "?.", "args", "typeargs"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["callee", "?.", "field", "typeargs"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["callee", "?.", "args", "typeargs", ".", "field"], stubs)).toBe(false);
    expect(accepts("left_hand_side_expression", ["callee", "?.", "args", "typeargs", "?.", "args"], stubs)).toBe(true);
  });

  it("rejects reserved expression references but permits keyword property names", () => {
    const stubs = {
      identifier: ["if", "for", "value"], identifier_name: ["if"],
      string_literal: ["string"], numeric_literal: ["number"], computed_property_name: ["computed"],
    };
    expect(accepts("identifier_reference", ["if"], stubs)).toBe(false);
    expect(accepts("identifier_reference", ["for"], stubs)).toBe(false);
    expect(accepts("identifier_reference", ["value"], stubs)).toBe(true);
    expect(accepts("property_name", ["if"], stubs)).toBe(true);
  });

  it("preserves super properties and new.target and import.meta expressions", () => {
    const stubs = {
      identifier: ["super", "new", "import", "value"], identifier_name: ["field", "target", "meta"],
      literal: ["literal"], array_literal: ["array"], object_literal: ["object"],
      function_expression: ["function"], class_expression: ["class"], template_literal: ["template"],
      regular_expression_literal: ["regex"], expression: ["index"], type_arguments: ["types"],
      private_identifier: ["#secret"], arguments: ["args"],
    };
    expect(accepts("member_expression", ["super", ".", "field"], stubs)).toBe(true);
    expect(accepts("member_expression", ["super", "[", "index", "]"], stubs)).toBe(true);
    expect(accepts("member_expression", ["new", ".", "target"], stubs)).toBe(true);
    expect(accepts("member_expression", ["import", ".", "meta"], stubs)).toBe(true);
    expect(accepts("call_expression", ["super", "args"], stubs)).toBe(true);
    expect(accepts("primary_expression", ["super"], stubs)).toBe(false);
  });

  it("requires array-type brackets on the same line as the element type", () => {
    const stubs = { postfix_type: ["T"] };
    expect(accepts("array_type", ["T", "[", "]"], stubs)).toBe(true);
    expect(accepts("array_type", ["T", "[", "]"], stubs, [1])).toBe(false);
    expect(accepts("array_type", ["T", "[", "]"], stubs, [2])).toBe(true);
  });

  it("requires definite-assignment markers on the binding's line", () => {
    const stubs = {
      binding_identifier: ["value"], binding_pattern: ["pattern"],
      type_annotation: ["type"], initializer: ["init"],
    };
    expect(accepts("ts_lexical_binding", ["value", "!", "type"], stubs)).toBe(true);
    expect(accepts("ts_lexical_binding", ["value", "!", "type"], stubs, [1])).toBe(false);
    expect(accepts("ts_lexical_binding", ["value", "!", "type"], stubs, [2])).toBe(true);
    expect(accepts("ts_lexical_binding", ["value", "type"], stubs)).toBe(true);
  });

  it("requires postfix non-null assertions on the expression's line", () => {
    const stubs = {
      primary_expression: ["value"], expression: ["index"], identifier_name: ["field"],
      private_identifier: ["#field"], template_literal: ["template"],
      type_arguments: ["types"], arguments: ["args"],
    };
    expect(accepts("member_expression", ["value", "!"], stubs)).toBe(true);
    expect(accepts("member_expression", ["value", "!"], stubs, [1])).toBe(false);
    expect(accepts("member_expression", ["value", "!", ".", "field"], stubs, [2])).toBe(true);
    expect(accepts("member_expression", ["value", "!", "!"], stubs, [2])).toBe(false);
  });

  it("derives non-null assertions after calls and their continuations", () => {
    const stubs = {
      primary_expression: ["callee"], arguments: ["args"], expression: ["index"],
      identifier_name: ["field"], private_identifier: ["#field"], template_literal: ["template"],
      type_arguments: ["types"], import_call_arguments: ["importargs"],
    };
    expect(accepts("left_hand_side_expression", ["callee", "args", "!"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["callee", "args", "!", ".", "field"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["callee", "args", "!", "args"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["callee", "args", "!", "?.", "field"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["callee", "args", "!"], stubs, [2])).toBe(false);
    expect(accepts("left_hand_side_expression", ["callee", "args", "!", ".", "field"], stubs, [3])).toBe(true);
  });

  it("derives instantiation expressions after calls and their continuations", () => {
    const stubs = {
      primary_expression: ["callee"], arguments: ["args"], expression: ["index"],
      identifier_name: ["field"], private_identifier: ["#field"], template_literal: ["template"],
      type_arguments: ["typeargs"], import_call_arguments: ["importargs"],
    };
    expect(accepts("left_hand_side_expression", ["callee", "args", "typeargs"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["callee", "args", "typeargs", ".", "field"], stubs)).toBe(false);
    expect(accepts("left_hand_side_expression", ["callee", "typeargs", ".", "field"], stubs)).toBe(false);
    expect(accepts("left_hand_side_expression", ["callee", "args", "typeargs", "?.", "field"], stubs)).toBe(false);
    expect(accepts("left_hand_side_expression", ["callee", "args", "typeargs", "?.", "args"], stubs)).toBe(true);
    expect(accepts("left_hand_side_expression", ["callee", "args", "typeargs", "?.", "args"], stubs, [2])).toBe(true);
    expect(accepts("left_hand_side_expression", ["callee", "args", "typeargs", "[", "index", "]"], stubs)).toBe(false);
    expect(accepts("left_hand_side_expression", ["callee", "args", "typeargs", "[", "index", "]"], stubs, [3])).toBe(true);
    expect(accepts("left_hand_side_expression", ["callee", "args", "typeargs", "!", ".", "field"], stubs)).toBe(false);
    expect(accepts("left_hand_side_expression", ["callee", "args", "typeargs", "?."], stubs)).toBe(false);
  });

  it("derives this-based type predicates without treating this as a binding identifier", () => {
    const stubs = { identifier: ["this", "value"], type: ["T"] };
    expect(accepts("binding_identifier", ["this"], stubs)).toBe(false);
    expect(accepts("type_predicate", ["this", "is", "T"], stubs)).toBe(true);
    expect(accepts("type_predicate", ["asserts", "this", "is", "T"], stubs)).toBe(true);
    expect(accepts("type_predicate", ["asserts", "this"], stubs)).toBe(true);
    expect(accepts("type_predicate", ["value", "is", "T"], stubs)).toBe(true);
    expect(accepts("type_predicate", ["this", "is"], stubs)).toBe(false);
  });

  it("derives this parameters without treating this as a binding identifier", () => {
    const stubs = {
      identifier: ["this", "value"], binding_pattern: ["pattern"],
      type_annotation: ["type"], initializer: ["init"], decorator_list: ["decorator"],
    };
    expect(accepts("parameter_list", ["this", "type", ",", "value", "type"], stubs)).toBe(true);
    expect(accepts("required_parameter", ["this", "type"], stubs)).toBe(true);
    expect(accepts("required_parameter", ["this"], stubs)).toBe(true);
    expect(accepts("required_parameter", ["this", "?", "type"], stubs)).toBe(false);
    expect(accepts("required_parameter", ["this", "init"], stubs)).toBe(false);
  });

  it("derives contextual keyword labels in named tuple members", () => {
    const stubs = {
      identifier: ["this", "new", "name", "if"], identifier_name: ["this", "new", "name", "if"],
      type: ["T"],
    };
    expect(accepts("tuple_element_type", ["this", ":", "T"], stubs)).toBe(true);
    expect(accepts("tuple_element_type", ["this", "?", ":", "T"], stubs)).toBe(true);
    expect(accepts("tuple_element_type", ["...", "new", ":", "T"], stubs)).toBe(true);
    expect(accepts("tuple_element_type", ["name", ":", "T"], stubs)).toBe(true);
    expect(accepts("tuple_element_type", ["if", ":", "T"], stubs)).toBe(false);
  });

  it("rejects reserved binding names while preserving keyword property names", () => {
    const stubs = {
      identifier: ["if", "for", "value"], identifier_name: ["if"],
      string_literal: ["string"], numeric_literal: ["number"], computed_property_name: ["computed"],
    };
    expect(accepts("binding_identifier", ["if"], stubs)).toBe(false);
    expect(accepts("binding_identifier", ["for"], stubs)).toBe(false);
    expect(accepts("binding_identifier", ["value"], stubs)).toBe(true);
    expect(accepts("property_name", ["if"], stubs)).toBe(true);
  });

  it("requires a same-line extends in conditional types", () => {
    const stubs = {
      union_or_intersection_or_primary_type: ["T"], non_conditional_type: ["U"], type: ["A", "B"],
    };
    const tokens = ["T", "extends", "U", "?", "A", ":", "B"];
    expect(accepts("conditional_type", tokens, stubs)).toBe(true);
    expect(accepts("conditional_type", tokens, stubs, [1])).toBe(false);
  });

  it("requires same-line type arguments but permits a standalone type name", () => {
    const stubs = { type_name: ["Name"], type_arguments: ["args"] };
    expect(accepts("type_reference", ["Name", "args"], stubs)).toBe(true);
    expect(accepts("type_reference", ["Name", "args"], stubs, [1])).toBe(false);
    expect(accepts("type_reference", ["Name"], stubs)).toBe(true);
  });

  it("derives ambient var declarations", () => {
    const stubs = {
      declaration: ["decl"], ambient_module_declaration: ["ambientModule"],
      ambient_global_declaration: ["global"], variable_declaration_list: ["decls"],
    };
    expect(accepts("ambient_declaration", ["declare", "var", "decls", ";"], stubs)).toBe(true);
    expect(accepts("ambient_declaration", ["declare", "var", "decls", "<ASI>"], stubs)).toBe(true);
  });

  it("connects exported ambient var declarations to export syntax", () => {
    const stubs = {
      export_from_clause: ["fromClause"], from_clause: ["from"], with_clause: ["with"],
      named_exports: ["exports"], variable_statement: ["variable"], declaration: ["decl"],
      class_declaration: ["class"], function_declaration: ["function"], assignment_expression: ["expression"],
      interface_declaration: ["interface"], namespace_declaration: ["namespace"], identifier: ["name"],
      import_alias_declaration: ["alias"], import_require_declaration: ["require"],
      ambient_module_declaration: ["module"], ambient_global_declaration: ["global"],
    };
    expect(accepts("export_declaration", ["export", "declare", "variable"], stubs)).toBe(true);
  });

  it("derives bodyless ambient string modules without bodyless named namespaces", () => {
    const moduleStubs = { string_literal: ["module"], identifier: ["name"], namespace_body: ["body"] };
    expect(accepts("ambient_module_declaration", ["declare", "module", "module", ";"], moduleStubs)).toBe(true);
    expect(accepts("ambient_module_declaration", ["declare", "module", "module", "<ASI>"], moduleStubs)).toBe(true);
    expect(accepts("ambient_module_declaration", ["declare", "module", "module", "{", "body", "}"], moduleStubs)).toBe(true);
    expect(accepts("ambient_module_declaration", ["declare", "module", "name", ";"], moduleStubs)).toBe(false);
  });

  it("derives decorated class expressions without allowing standalone decorators", () => {
    const stubs = {
      decorator_list: ["@decorator"], binding_identifier: ["name"],
      type_parameters: ["types"], class_heritage: ["heritage"], class_element_list: ["members"],
    };
    expect(accepts("class_expression", ["@decorator", "class", "name", "{", "}"], stubs)).toBe(true);
    expect(accepts("class_expression", ["class", "{", "}"], stubs)).toBe(true);
    expect(accepts("class_expression", ["@decorator", "{", "}"], stubs)).toBe(false);
  });

  it("requires initialized const bindings in classic for headers", () => {
    const stubs = {
      expression: ["condition"], assignment_expression: ["values"], statement: ["stmt"],
      variable_declaration_list: ["decl"], binding_identifier: ["name", "other"],
      binding_pattern: ["pattern"], initializer: ["init"], type_annotation: ["annotation"],
      left_hand_side_expression: ["target"], assignment_pattern: ["assignment"],
    };
    expect(accepts("iteration_statement", ["for", "(", "const", "name", "init", ";", ";", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "const", "name", ";", ";", ")", "stmt"], stubs)).toBe(false);
    expect(accepts("iteration_statement", ["for", "(", "const", "name", "init", ",", "other", ";", ";", ")", "stmt"], stubs)).toBe(false);
    expect(accepts("iteration_statement", ["for", "(", "const", "name", "of", "values", ")", "stmt"], stubs)).toBe(true);
  });

  it("requires an assignment expression in for-of RHS but permits comma expressions in for-in", () => {
    const stubs = {
      assignment_expression: ["left", "right", "grouped"], statement: ["stmt"],
      variable_declaration_list: ["decl"], binding_list: ["bindings"], binding_identifier: ["name"],
      binding_pattern: ["pattern"], initializer: ["init"], type_annotation: ["annotation"],
      left_hand_side_expression: ["target"], assignment_pattern: ["assignment"],
    };
    expect(accepts("iteration_statement", ["for", "(", "target", "of", "left", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "target", "of", "grouped", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "target", "of", "left", ",", "right", ")", "stmt"], stubs)).toBe(false);
    expect(accepts("iteration_statement", ["for", "(", "target", "in", "left", ",", "right", ")", "stmt"], stubs)).toBe(true);
  });

  it.each([
    { description: "using without initializer", tokens: ["using", "name", ";"] },
    { description: "using binding pattern", tokens: ["using", "pattern", "init", ";"] },
    { description: "await using without initializer", tokens: ["await", "using", "name", ";"] },
    { description: "const without initializer", tokens: ["const", "name", ";"] },
    { description: "const with a later uninitialized binding", tokens: ["const", "name", "init", ",", "other", ";"] },
  ])("rejects non-ambient $description", ({ tokens }) => {
    const stubs = {
      binding_identifier: ["name", "other"], binding_pattern: ["pattern"],
      type_annotation: ["annotation"], initializer: ["init"],
    };
    expect(accepts("lexical_declaration", tokens, stubs)).toBe(false);
  });

  it("preserves initialized declarations, uninitialized let, and ambient const", () => {
    const stubs = {
      binding_identifier: ["name", "other"], binding_pattern: ["pattern"],
      type_annotation: ["annotation"], initializer: ["init"],
    };
    expect(accepts("lexical_declaration", ["const", "name", "init", ",", "pattern", "init", ";"], stubs)).toBe(true);
    expect(accepts("lexical_declaration", ["using", "name", "init", ",", "other", "annotation", "init", ";"], stubs)).toBe(true);
    expect(accepts("lexical_declaration", ["await", "using", "name", "init", "<ASI>"], stubs)).toBe(true);
    expect(accepts("lexical_declaration", ["using", "name", "init", ";"], stubs, [1])).toBe(false);
    expect(accepts("lexical_declaration", ["await", "using", "name", "init", ";"], stubs, [1])).toBe(true);
    expect(accepts("lexical_declaration", ["let", "name", ";"], stubs)).toBe(true);
    expect(accepts("lexical_declaration", ["const", "name", "annotation", ";"], stubs, [], true)).toBe(true);
    expect(accepts("ambient_declaration", ["declare", "const", "name", "annotation", ";"], {
      ...stubs, function_declaration: ["function"], class_declaration: ["class"],
      type_alias_declaration: ["alias"], interface_declaration: ["interface"],
      enum_declaration: ["enum"], namespace_declaration: ["namespace"],
      ambient_module_declaration: ["module"], ambient_global_declaration: ["global"],
    }, [], true)).toBe(true);
  });

  it("derives type-only require imports without extending qualified aliases", () => {
    const stubs = {
      binding_identifier: ["name", "type"], string_literal: ["module"],
      entity_name: ["qualified"],
    };
    expect(accepts("import_require_declaration", ["import", "type", "name", "=", "require", "(", "module", ")", ";"], stubs)).toBe(true);
    expect(accepts("import_require_declaration", ["import", "type", "=", "require", "(", "module", ")", ";"], stubs)).toBe(true);
    expect(accepts("import_alias_declaration", ["import", "type", "name", "=", "qualified", ";"], stubs)).toBe(false);
    expect(accepts("import_require_declaration", ["import", "type", "name", "=", "require", "(", ")", ";"], stubs)).toBe(false);
  });

  it("derives enum initializer assignment expressions and retains binary enum values", () => {
    const stubs = {
      property_name: ["member"], literal: ["one", "two"], identifier: ["name"],
      assignment_expression: ["unary", "grouped", "computed"],
    };
    for (const expression of ["unary", "grouped", "computed"]) {
      expect(accepts("enum_member", ["member", "=", expression], stubs)).toBe(true);
    }
    expect(accepts("enum_member", ["member", "=", "one", "<<", "two"], stubs)).toBe(true);
    expect(accepts("enum_member", ["member", "="], stubs)).toBe(false);
  });

  it("derives unary, parenthesized, and call expressions in enum initializers", () => {
    const stubs = {
      property_name: ["member"], literal: ["one", "two"], identifier: ["name"],
      identifier_reference: ["name"], identifier_name: ["name"], private_identifier: ["#name"],
      array_literal: ["array"], object_literal: ["object"], function_expression: ["function"],
      class_expression: ["class"], template_literal: ["template"], regular_expression_literal: ["regex"],
      arrow_function: ["arrow"], yield_expression: ["yield"], assignment_pattern: ["pattern"],
      ts_type_assertion: ["assertion"], type: ["type"], const_type: ["consttype"],
      type_arguments: ["typeargs"], arguments: ["args"], optional_expression: ["optional"],
      import_call_arguments: ["importargs"],
    };
    expect(accepts("enum_member", ["member", "=", "-", "one"], stubs)).toBe(true);
    expect(accepts("enum_member", ["member", "=", "~", "name"], stubs)).toBe(true);
    expect(accepts("enum_member", ["member", "=", "(", "one", "<<", "two", ")"], stubs)).toBe(true);
    expect(accepts("enum_member", ["member", "=", "name", "args"], stubs)).toBe(true);
    expect(accepts("enum_member", ["member", "=", "(", "one", "<<", ")"], stubs)).toBe(false);
  });

  it("derives class auto-accessors without permitting optional markers", () => {
    const stubs = {
      decorator_list: ["@decorator"], block: ["block"], property_name: ["name"],
      private_identifier: ["#secret"], type_annotation: ["type"], initializer: ["init"],
      type_parameters: ["types"], parameter_list: ["params"], return_type_annotation: ["result"],
      function_body: ["body"], index_member_declaration: ["index"],
    };
    expect(accepts("class_element", ["accessor", "name", "type", "init", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["@decorator", "static", "accessor", "#secret", "init", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["abstract", "accessor", "name", "type", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["accessor", "name", "!", "type", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["accessor", "name", "?", "type", ";"], stubs)).toBe(false);
    expect(accepts("class_element", ["accessor", "name", "!", "type", "init", ";"], stubs)).toBe(false);
  });

  it("derives ordinary member expressions as well as new expressions", () => {
    const stubs = { member_expression: ["value"], arguments: ["args"] };
    expect(accepts("new_expression", ["value"], stubs)).toBe(true);
    expect(accepts("new_expression", ["new", "value"], stubs)).toBe(true);
  });

  it("derives arrays with elisions and spread elements", () => {
    const stubs = { assignment_expression: ["a", "b", "values"] };
    expect(accepts("array_literal", ["[", "]"], stubs)).toBe(true);
    expect(accepts("array_literal", ["[", ",", "]"], stubs)).toBe(true);
    expect(accepts("array_literal", ["[", ",", ",", "]"], stubs)).toBe(true);
    expect(accepts("array_literal", ["[", ",", "a", "]"], stubs)).toBe(true);
    expect(accepts("array_literal", ["[", "a", ",", ",", "b", "]"], stubs)).toBe(true);
    expect(accepts("array_literal", ["[", "a", ",", ",", "]"], stubs)).toBe(true);
    expect(accepts("array_literal", ["[", ",", "a", ",", ",", "...", "values", ",", "]"], stubs)).toBe(true);
    expect(accepts("array_literal", ["[", "...", "values", "]"], stubs)).toBe(true);
    expect(accepts("array_literal", ["[", "...", "values", ",", ",", "a", "]"], stubs)).toBe(true);
    expect(accepts("array_literal", ["[", "a", "b", "]"], stubs)).toBe(false);
    expect(accepts("array_literal", ["[", "...", ",", "]"], stubs)).toBe(false);
  });

  it("preserves existing array binding derivations", () => {
    const stubs = { binding_identifier: ["item", "rest"] };
    expect(accepts("array_binding_pattern", ["[", "]"], stubs)).toBe(true);
    expect(accepts("array_binding_pattern", ["[", "item", ",", "]"], stubs)).toBe(true);
    expect(accepts("array_binding_pattern", ["[", "...", "rest", "]"], stubs)).toBe(true);
    expect(accepts("array_binding_pattern", ["[", "item", ",", "...", "rest", "]"], stubs)).toBe(true);
  });

  it("derives array binding holes and rest bindings", () => {
    const stubs = { binding_identifier: ["a", "b", "rest"], initializer: ["init"] };
    expect(accepts("array_binding_pattern", ["[", ",", ",", "]"], stubs)).toBe(true);
    expect(accepts("array_binding_pattern", ["[", ",", "a", "]"], stubs)).toBe(true);
    expect(accepts("array_binding_pattern", ["[", "a", ",", ",", "b", "]"], stubs)).toBe(true);
    expect(accepts("array_binding_pattern", ["[", ",", "...", "rest", "]"], stubs)).toBe(true);
    expect(accepts("array_binding_pattern", ["[", "a", "init", ",", ",", "...", "rest", "]"], stubs)).toBe(true);
    expect(accepts("array_binding_pattern", ["[", "...", "[", "a", "]", "]"], stubs)).toBe(true);
  });

  it("rejects malformed array rest bindings", () => {
    const stubs = { binding_identifier: ["a", "rest"] };
    expect(accepts("array_binding_pattern", ["[", "a", "...", "rest", "]"], stubs)).toBe(false);
    expect(accepts("array_binding_pattern", ["[", "...", "rest", ",", "]"], stubs)).toBe(false);
    expect(accepts("array_binding_pattern", ["[", "...", "rest", ",", "a", "]"], stubs)).toBe(false);
  });

  it("derives object rest bindings with or without preceding properties", () => {
    const stubs = { binding_identifier: ["a", "rest"], property_name: ["key"] };
    expect(accepts("object_binding_pattern", ["{", "}"], stubs)).toBe(true);
    expect(accepts("object_binding_pattern", ["{", "...", "rest", "}"], stubs)).toBe(true);
    expect(accepts("object_binding_pattern", ["{", "a", ",", "...", "rest", "}"], stubs)).toBe(true);
    expect(accepts("object_binding_pattern", ["{", "key", ":", "a", ",", "}"], stubs)).toBe(true);
  });

  it("rejects malformed object rest bindings", () => {
    const stubs = { binding_identifier: ["a", "rest"], property_name: ["key"] };
    expect(accepts("object_binding_pattern", ["{", "a", "...", "rest", "}"], stubs)).toBe(false);
    expect(accepts("object_binding_pattern", ["{", "...", "rest", ",", "}"], stubs)).toBe(false);
    expect(accepts("object_binding_pattern", ["{", "...", "rest", ",", "a", "}"], stubs)).toBe(false);
    expect(accepts("object_binding_pattern", ["{", ",", "...", "rest", "}"], stubs)).toBe(false);
  });

  it("derives spread arguments without allowing omitted arguments", () => {
    const stubs = { assignment_expression: ["a", "b", "values"], type_arguments: ["types"] };
    expect(accepts("arguments", ["(", "...", "values", ")"], stubs)).toBe(true);
    expect(accepts("arguments", ["(", "a", ",", "...", "values", ",", "b", ",", ")"], stubs)).toBe(true);
    expect(accepts("arguments", ["(", ")"], stubs)).toBe(true);
    expect(accepts("arguments", ["(", "a", ",", ",", "b", ")"], stubs)).toBe(false);
    expect(accepts("arguments", ["(", "...", ")"], stubs)).toBe(false);
  });

  it("derives classic lexical and iteration-target for loops", () => {
    const stubs = {
      expression: ["expr", "values"], assignment_expression: ["values"], statement: ["stmt"],
      variable_declaration_list: ["varDecl"], binding_list: ["bindings"], initialized_binding_list: ["bindings"],
      binding_identifier: ["name"], binding_pattern: ["pattern"],
      left_hand_side_expression: ["target"], type_annotation: ["annotation"],
    };
    expect(accepts("iteration_statement", ["for", "(", "let", "bindings", ";", "expr", ";", "expr", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "const", "bindings", ";", ";", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "const", "pattern", "of", "values", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "target", "of", "values", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "target", "in", "values", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "let", "name", "of", "values", ")", "stmt"], stubs)).toBe(true);
  });

  it("derives for-await-of but not for-await-in", () => {
    const stubs = {
      expression: ["values"], assignment_expression: ["values"], statement: ["stmt"], variable_declaration_list: ["decl"],
      binding_list: ["bindings"], binding_identifier: ["name"], binding_pattern: ["pattern"],
      left_hand_side_expression: ["target"], type_annotation: ["annotation"],
    };
    expect(accepts("iteration_statement", ["for", "await", "(", "const", "name", "of", "values", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "await", "(", "target", "of", "values", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "await", "(", "const", "name", "in", "values", ")", "stmt"], stubs)).toBe(false);
    expect(accepts("iteration_statement", ["for", "await", "(", "of", "values", ")", "stmt"], stubs)).toBe(false);
  });

  it("derives using declarations in classic and for-of headers only", () => {
    const stubs = {
      expression: ["values", "condition"], assignment_expression: ["values"], statement: ["stmt"], variable_declaration_list: ["decl"],
      binding_list: ["bindings"], binding_identifier: ["resource", "other"], binding_pattern: ["pattern"],
      left_hand_side_expression: ["target"], assignment_pattern: ["assignment"], type_annotation: ["annotation"],
      initializer: ["init"],
    };
    expect(accepts("iteration_statement", ["for", "(", "using", "resource", "init", ",", "other", "init", ";", ";", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "using", "resource", "annotation", "init", ";", ";", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "await", "using", "resource", "init", ";", "condition", ";", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "using", "resource", "of", "values", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "await", "using", "resource", "of", "values", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "await", "(", "await", "using", "resource", "of", "values", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "using", "resource", "in", "values", ")", "stmt"], stubs)).toBe(false);
    expect(accepts("iteration_statement", ["for", "(", "using", "pattern", "of", "values", ")", "stmt"], stubs)).toBe(false);
    expect(accepts("iteration_statement", ["for", "(", "using", "resource", ";", ";", ")", "stmt"], stubs)).toBe(false);
    expect(accepts("iteration_statement", ["for", "(", "using", "resource", "annotation", "of", "values", ")", "stmt"], stubs)).toBe(false);
    expect(accepts("iteration_statement", ["for", "(", "using", "resource", "init", "of", "values", ")", "stmt"], stubs)).toBe(false);
    expect(accepts("iteration_statement", ["for", "(", "using", "resource", "of", "values", ")", "stmt"], stubs, [3])).toBe(false);
    expect(accepts("iteration_statement", ["for", "(", "using", "resource", "init", ";", ";", ")", "stmt"], stubs, [3])).toBe(false);
    expect(accepts("iteration_statement", ["for", "(", "await", "using", "resource", "of", "values", ")", "stmt"], stubs, [3])).toBe(true);
  });

  it("requires exactly one catch before an optional finally", () => {
    const stubs = { block: ["block"], ts_catch_parameter: ["param"] };
    expect(accepts("try_statement", ["try", "block", "catch", "block"], stubs)).toBe(true);
    expect(accepts("try_statement", ["try", "block", "catch", "(", "param", ")", "block", "finally", "block"], stubs)).toBe(true);
    expect(accepts("try_statement", ["try", "block", "finally", "block"], stubs)).toBe(true);
    expect(accepts("try_statement", ["try", "block"], stubs)).toBe(false);
    expect(accepts("try_statement", ["try", "block", "catch", "block", "catch", "block"], stubs)).toBe(false);
    expect(accepts("try_statement", ["try", "block", "finally", "block", "catch", "block"], stubs)).toBe(false);
  });

  it("connects for headers to lexical and destructuring bindings", () => {
    const stubs = {
      expression: ["values"], assignment_expression: ["values"], statement: ["stmt"], binding_identifier: ["name"],
      left_hand_side_expression: ["target"], property_name: ["key"],
      initializer: ["init"], type_annotation: ["annotation"],
    };
    expect(accepts("iteration_statement", ["for", "(", "let", "name", "init", ";", ";", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "const", "[", "name", "]", "of", "values", ")", "stmt"], stubs)).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "let", "name", "init", ";", ")", "stmt"], stubs)).toBe(false);
  });

  it("derives getters, setters, and async methods without a line break after async", () => {
    const stubs = {
      property_name: ["name"], type_parameters: ["types"], parameter_list: ["params"],
      return_type_annotation: ["result"], function_body: ["body"],
    };
    expect(accepts("method_definition", ["get", "name", "(", ")", "result", "{", "body", "}"], stubs)).toBe(true);
    expect(accepts("method_definition", ["set", "name", "(", "params", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("method_definition", ["async", "name", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("method_definition", ["async", "*", "name", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("method_definition", ["*", "name", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("method_definition", ["async", "name", "(", ")", "{", "}"], stubs, [1])).toBe(false);
    expect(accepts("method_definition", ["get", "name", "(", "params", ")", "{", "}"], stubs)).toBe(false);
  });

  it("restricts shorthand object properties to identifier references", () => {
    const stubs = {
      identifier_reference: ["name"], property_name: ["name", "string", "number", "computed"],
      assignment_expression: ["value"], method_definition: ["method"],
    };
    expect(accepts("property_definition", ["name"], stubs)).toBe(true);
    expect(accepts("property_definition", ["string", ":", "value"], stubs)).toBe(true);
    expect(accepts("property_definition", ["number", ":", "value"], stubs)).toBe(true);
    expect(accepts("property_definition", ["computed", ":", "value"], stubs)).toBe(true);
    expect(accepts("property_definition", ["...", "value"], stubs)).toBe(true);
    expect(accepts("property_definition", ["method"], stubs)).toBe(true);
    expect(accepts("property_definition", ["string"], stubs)).toBe(false);
    expect(accepts("property_definition", ["number"], stubs)).toBe(false);
    expect(accepts("property_definition", ["computed"], stubs)).toBe(false);
  });

  it("requires colons for actual string and numeric property-name branches", () => {
    const stubs = {
      identifier_reference: ["name"], identifier_name: ["name"],
      string_literal: ["string"], numeric_literal: ["number"],
      computed_property_name: ["computed"], assignment_expression: ["value"],
      method_definition: ["method"],
    };
    expect(accepts("property_definition", ["name"], stubs)).toBe(true);
    expect(accepts("property_definition", ["string", ":", "value"], stubs)).toBe(true);
    expect(accepts("property_definition", ["number", ":", "value"], stubs)).toBe(true);
    expect(accepts("property_definition", ["string"], stubs)).toBe(false);
    expect(accepts("property_definition", ["number"], stubs)).toBe(false);
  });

  it("derives class modifiers and private fields and methods", () => {
    const stubs = {
      property_name: ["field", "name"], private_identifier: ["#secret"],
      type_annotation: ["annotation"], initializer: ["init"], type_parameters: ["types"],
      parameter_list: ["params"], return_type_annotation: ["result"], function_body: ["body"],
      index_member_declaration: ["index"],
    };
    expect(accepts("class_element", ["public", "static", "readonly", "field", "init", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["static", "name", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("class_element", ["#secret", "init", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["async", "*", "#secret", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("class_element", ["get", "#secret", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("class_element", ["set", "#secret", "(", "params", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("class_element", ["async", "#secret", "(", ")", "{", "}"], stubs, [1])).toBe(false);
  });

  it("derives decorators on class fields, methods, and accessors", () => {
    const stubs = {
      decorator_list: ["@decorator"], block: ["block"], property_name: ["field", "method"],
      private_identifier: ["#secret"], type_annotation: ["type"], initializer: ["init"],
      type_parameters: ["types"], parameter_list: ["params"], return_type_annotation: ["result"],
      function_body: ["body"], index_member_declaration: ["index"],
    };
    expect(accepts("class_element", ["@decorator", "public", "method", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("class_element", ["@decorator", "field", "init", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["@decorator", "get", "#secret", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("class_element", ["@decorator", "static", "block"], stubs)).toBe(false);
    expect(accepts("class_element", ["@decorator", "constructor", "(", ")", "{", "}"], stubs)).toBe(false);
    expect(accepts("class_element", ["@decorator", ";"], stubs)).toBe(false);
  });

  it("connects multiple decorator productions to class members", () => {
    const stubs = {
      identifier: ["mark"], decorator_call_expression: ["call"], block: ["block"],
      field_definition: ["field"], method_definition: ["method"],
      private_method_definition: ["privateMethod"], class_method_signature: ["signature"],
      index_member_declaration: ["index"], parameter_list: ["params"], function_body: ["body"],
    };
    expect(accepts("class_element", ["@", "mark", "@", "mark", "public", "method"], stubs)).toBe(true);
    expect(accepts("class_element", ["@", "mark", "constructor", "(", ")", ";"], stubs)).toBe(false);
  });

  it("derives parenthesized decorator expressions without permitting unparenthesized continuations", () => {
    const stubs = { identifier: ["mark", "member"], expression: ["expr"], arguments: ["args"] };
    expect(accepts("decorator", ["@", "(", "expr", ")"], stubs)).toBe(true);
    expect(accepts("decorator", ["@", "mark"], stubs)).toBe(true);
    expect(accepts("decorator", ["@", "mark", ".", "member", "args"], stubs)).toBe(true);
    expect(accepts("decorator", ["@", "(", ")"], stubs)).toBe(false);
    expect(accepts("decorator", ["@", "(", "expr", ")", ".", "member"], stubs)).toBe(false);
    expect(accepts("decorator", ["@", "(", "expr", ")", "args"], stubs)).toBe(false);
  });

  it("derives ordered combinations of parameter-property modifiers", () => {
    const stubs = {
      decorator_list: ["@decorator"], binding_identifier_or_pattern: ["name"],
      binding_identifier: ["name"], type_annotation: ["type"], initializer: ["init"],
    };
    expect(accepts("required_parameter", ["public", "readonly", "name", "type"], stubs)).toBe(true);
    expect(accepts("required_parameter", ["public", "override", "readonly", "name", "type"], stubs)).toBe(true);
    expect(accepts("required_parameter", ["override", "readonly", "name", "type"], stubs)).toBe(true);
    expect(accepts("required_parameter", ["override", "name", "type"], stubs)).toBe(true);
    expect(accepts("optional_parameter", ["private", "readonly", "name", "?", "type"], stubs)).toBe(true);
    expect(accepts("required_parameter", ["readonly", "override", "name", "type"], stubs)).toBe(false);
    expect(accepts("required_parameter", ["public", "private", "name", "type"], stubs)).toBe(false);
  });

  it("derives executable namespace statements without exporting arbitrary statements", () => {
    const stubs = { declaration: ["decl"], statement: ["stmt"], variable_statement: ["var"] };
    expect(accepts("namespace_body", ["decl", "stmt", "export", "decl"], stubs)).toBe(true);
    expect(accepts("namespace_body", ["export", "var"], stubs)).toBe(true);
    expect(accepts("namespace_body", ["export", "stmt"], stubs)).toBe(false);
    expect(accepts("namespace_body", ["export", "export", "decl"], stubs)).toBe(false);
  });

  it("connects namespace elements to expression statements and semicolons", () => {
    const stubs = {
      declaration: ["decl"], expression: ["expr"], block: ["block"],
      variable_statement: ["var"], if_statement: ["if"], iteration_statement: ["loop"],
      continue_statement: ["continue"], break_statement: ["break"], return_statement: ["return"],
      with_statement: ["with"], labelled_statement: ["label"], switch_statement: ["switch"],
      throw_statement: ["throw"], try_statement: ["try"], debugger_statement: ["debugger"],
      empty_statement: ["empty"],
    };
    expect(accepts("namespace_body", ["expr", ";"], stubs)).toBe(true);
    expect(accepts("namespace_body", ["expr", "<ASI>"], stubs)).toBe(true);
    expect(accepts("namespace_body", ["expr"], stubs)).toBe(false);
  });

  it("derives local and exported namespace import aliases", () => {
    const stubs = {
      declaration: ["decl"], statement: ["stmt"], variable_statement: ["var"],
      binding_identifier: ["local", "shared", "type"], entity_name: ["qualified"],
    };
    expect(accepts("namespace_body", ["import", "local", "=", "qualified", ";"], stubs)).toBe(true);
    expect(accepts("namespace_body", ["export", "import", "shared", "=", "qualified", ";"], stubs)).toBe(true);
    expect(accepts("namespace_body", ["import", "local", "=", "qualified", "<ASI>"], stubs)).toBe(true);
    expect(accepts("namespace_body", ["import", "local", "=", "qualified"], stubs)).toBe(false);
    expect(accepts("namespace_body", ["import", "type", "local", "=", "qualified", ";"], stubs)).toBe(false);
    expect(accepts("namespace_body", ["export", "export", "import", "shared", "=", "qualified", ";"], stubs)).toBe(false);
  });

  it("connects namespace aliases to qualified entity names", () => {
    const stubs = {
      declaration: ["decl"], statement: ["stmt"], variable_statement: ["var"],
      binding_identifier: ["local"], namespace_name: ["root"], identifier_reference: ["inner"],
    };
    expect(accepts("namespace_body", ["import", "local", "=", "root", ".", "inner", ";"], stubs)).toBe(true);
  });

  it("derives bodyless class signatures without allowing bodyless object methods", () => {
    const stubs = {
      block: ["block"], property_name: ["name"], private_identifier: ["#secret"],
      type_annotation: ["type"], initializer: ["init"], type_parameters: ["types"],
      parameter_list: ["params"], return_type_annotation: ["result"], function_body: ["body"],
      index_member_declaration: ["index"], identifier_reference: ["name"],
      assignment_expression: ["value"],
    };
    expect(accepts("class_element", ["name", "(", "params", ")", "result", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["abstract", "name", "(", ")", "result", "<ASI>"], stubs)).toBe(true);
    expect(accepts("class_element", ["#secret", "(", "params", ")", "result", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["constructor", "(", "params", ")", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["constructor", "(", "params", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("class_element", ["abstract", "get", "name", "(", ")", "result", ";"], stubs)).toBe(true);
    expect(accepts("class_element", ["abstract", "set", "name", "(", "params", ")", ";"], stubs)).toBe(true);
    expect(accepts("property_definition", ["name", "(", ")", ";"], stubs)).toBe(false);
    expect(accepts("class_element", ["name", "(", ")", "result"], stubs)).toBe(false);
  });

  it("requires explicit or inserted separators between class fields", () => {
    const stubs = {
      block: ["block"], property_name: ["first", "second"], private_identifier: ["#secret"],
      type_annotation: ["type"], initializer: ["init"], type_parameters: ["types"],
      parameter_list: ["params"], return_type_annotation: ["result"], function_body: ["body"],
      index_member_declaration: ["index"],
    };
    expect(accepts("class_element_list", ["first", "type", ";", "second", "type", ";"], stubs)).toBe(true);
    expect(accepts("class_element_list", ["first", "type", "<ASI>", "second", "type", "<ASI>"], stubs)).toBe(true);
    expect(accepts("class_element_list", ["first", "type", "second", "type"], stubs)).toBe(false);
    expect(accepts("field_definition", ["first", "type", "<ASI>"], stubs)).toBe(true);
    expect(accepts("field_definition", ["first", "type"], stubs)).toBe(false);
  });

  it("requires a separator after a class index signature", () => {
    const stubs = { binding_identifier: ["key"], type: ["string"], type_annotation: ["type"] };
    expect(accepts("index_member_declaration", ["[", "key", ":", "string", "]", "type", ";"], stubs)).toBe(true);
    expect(accepts("index_member_declaration", ["[", "key", ":", "string", "]", "type", "<ASI>"], stubs)).toBe(true);
    expect(accepts("index_member_declaration", ["[", "key", ":", "string", "]", "type"], stubs)).toBe(false);
  });

  it.each(["index_signature", "index_member_declaration"])(
    "derives union, template, and aliased key types in %s",
    (production) => {
      const stubs = {
        binding_identifier: ["key"], type_annotation: ["annotation"],
        primary_type: ["string", "symbol", "pattern"], type_reference: ["KeyAlias"],
        array_type: ["array"], indexed_access_type: ["indexed"], infer_type: ["infer"],
        function_type: ["function"], constructor_type: ["constructor"], conditional_type: ["conditional"],
      };
      const end = production === "index_member_declaration" ? [";"] : [];
      expect(accepts(production, ["readonly", "[", "key", ":", "string", "|", "symbol", "]", "annotation", ...end], stubs)).toBe(true);
      expect(accepts(production, ["[", "key", ":", "pattern", "]", "annotation", ...end], stubs)).toBe(true);
      expect(accepts(production, ["[", "key", ":", "KeyAlias", "]", "annotation", ...end], stubs)).toBe(true);
      expect(accepts(production, ["[", "key", ":", "string", "|", "]", "annotation", ...end], stubs)).toBe(false);
      expect(accepts(production, ["[", "key", ":", "]", "annotation", ...end], stubs)).toBe(false);
      if (production === "index_member_declaration") {
        expect(accepts(production, ["[", "key", ":", "pattern", "]", "annotation"], stubs)).toBe(false);
      }
    },
  );

  it("connects index signatures to template-literal type syntax", () => {
    const stubs = {
      binding_identifier: ["key"], type_annotation: ["annotation"], type_reference: ["KeyAlias"],
      parenthesized_type: ["parenthesized"], object_type: ["object"], array_type: ["array"],
      tuple_type: ["tuple"], type_query: ["query"], this_type: ["this"], literal_type: ["literal"],
      import_type: ["import"], mapped_type: ["mapped"], indexed_access_type: ["indexed"],
      infer_type: ["infer"], function_type: ["function"], constructor_type: ["constructor"],
      conditional_type: ["conditional"], template_characters: ["text"], no_substitution_template: ["simple"],
    };
    const signature = ["[", "key", ":", "`", "text", "${", "string", "}", "`", "]", "annotation"];
    expect(accepts("index_signature", signature, stubs)).toBe(true);
    expect(accepts("index_member_declaration", [...signature, ";"], stubs)).toBe(true);
    expect(accepts("index_signature", ["[", "key", ":", "`", "text", "${", "}", "`", "]"], stubs)).toBe(false);
  });

  it("derives optional and definite-assignment class fields", () => {
    const stubs = {
      property_name: ["name"], private_identifier: ["#secret"],
      type_annotation: ["type"], initializer: ["init"],
    };
    expect(accepts("field_definition", ["name", "?", "type", ";"], stubs)).toBe(true);
    expect(accepts("field_definition", ["name", "?", "type", "init", ";"], stubs)).toBe(true);
    expect(accepts("field_definition", ["name", "!", "type", ";"], stubs)).toBe(true);
    expect(accepts("field_definition", ["#secret", "!", "type", ";"], stubs)).toBe(true);
    expect(accepts("field_definition", ["name", "type", "init", ";"], stubs)).toBe(true);
    expect(accepts("field_definition", ["name", "!", ";"], stubs)).toBe(false);
    expect(accepts("field_definition", ["name", "!", "type", "init", ";"], stubs)).toBe(false);
    expect(accepts("field_definition", ["name", "?", "!", "type", ";"], stubs)).toBe(false);
  });

  it("derives unmodified static blocks inside classes", () => {
    const stubs = {
      statement_list_item: ["stmt"], property_name: ["name"], private_identifier: ["#secret"],
      type_annotation: ["type"], initializer: ["init"], type_parameters: ["types"],
      parameter_list: ["params"], return_type_annotation: ["result"], function_body: ["body"],
      index_member_declaration: ["index"],
    };
    expect(accepts("class_element", ["static", "{", "}"], stubs)).toBe(true);
    expect(accepts("class_element", ["static", "{", "stmt", "stmt", "}"], stubs)).toBe(true);
    expect(accepts("class_element", ["public", "static", "{", "}"], stubs)).toBe(false);
    expect(accepts("class_element", ["static", "{", "stmt"], stubs)).toBe(false);
  });

  it("requires nonempty type arguments while preserving empty type parameters", () => {
    const stubs = { type: ["T", "U"], type_parameter: ["P"], assignment_expression: ["arg"] };
    expect(accepts("type_arguments", ["<", "T", ">"], stubs)).toBe(true);
    expect(accepts("type_arguments", ["<", "T", ",", "U", ",", ">"], stubs)).toBe(true);
    expect(accepts("type_arguments", ["<", ">"], stubs)).toBe(false);
    expect(accepts("type_arguments", ["<", ",", ">"], stubs)).toBe(false);
    expect(accepts("type_arguments", ["<", "T", ",", ",", ">"], stubs)).toBe(false);
    expect(accepts("type_parameters", ["<", ">"], stubs)).toBe(true);
    expect(accepts("arguments", ["<", "T", ">", "(", ")"], stubs)).toBe(true);
    expect(accepts("arguments", ["<", ">", "(", ")"], stubs)).toBe(false);
  });

  it("does not allow private property names in object literals", () => {
    const stubs = {
      identifier_reference: ["name"], property_name: ["name"], private_identifier: ["#secret"],
      assignment_expression: ["value"], type_parameters: ["types"], parameter_list: ["params"],
      return_type_annotation: ["result"], function_body: ["body"],
    };
    expect(accepts("property_definition", ["#secret", ":", "value"], stubs)).toBe(false);
    expect(accepts("property_definition", ["#secret", "(", ")", "{", "}"], stubs)).toBe(false);
  });

  it("derives defaults in nested destructuring assignment patterns", () => {
    const stubs = {
      conditional_expression: ["value"], left_hand_side_expression: ["target"],
      identifier_reference: ["x"], property_name: ["key"], assignment_operator: ["op"],
      arrow_function: ["arrow"], yield_expression: ["yield"], method_definition: ["method"],
    };
    expect(accepts("assignment_expression", ["{", "x", "=", "value", "}", "=", "value"], stubs)).toBe(true);
    expect(accepts("assignment_expression", ["{", "key", ":", "{", "x", "=", "value", "}", "}", "=", "value"], stubs)).toBe(true);
    expect(accepts("assignment_expression", ["[", "{", "x", "=", "value", "}", "]", "=", "value"], stubs)).toBe(true);
    expect(accepts("assignment_expression", ["{", "x", "=", "value", ",", "...", "target", "}", "=", "value"], stubs)).toBe(true);
    expect(accepts("assignment_expression", ["{", "x", "=", "value", "}"], stubs)).toBe(false);
    expect(accepts("assignment_expression", ["{", "x", "=", "}", "=", "value"], stubs)).toBe(false);
    expect(accepts("assignment_expression", ["{", "x", "=", "value", ",", "...", "target", ",", "}", "=", "value"], stubs)).toBe(false);
    expect(accepts("object_literal", ["{", "x", "=", "value", "}"], stubs)).toBe(false);
  });

  it("derives destructuring assignment targets in for-of", () => {
    const stubs = {
      conditional_expression: ["value", "values"], left_hand_side_expression: ["target"],
      identifier_reference: ["x"], property_name: ["key"], assignment_operator: ["op"],
      arrow_function: ["arrow"], yield_expression: ["yield"], statement: ["stmt"],
      expression: ["values"], variable_declaration_list: ["decl"], binding_list: ["bindings"],
      binding_identifier_or_pattern: ["binding"], type_annotation: ["annotation"],
    };
    expect(accepts("iteration_statement", ["for", "(", "{", "x", "=", "value", "}", "of", "values", ")", "stmt"], stubs)).toBe(true);
  });

  it("derives optional chains with bases and continued accesses", () => {
    const stubs = {
      member_expression: ["base"], call_expression: ["call"],
      arguments: ["args"], expression: ["index"],
      identifier_name: ["field"], private_identifier: ["#field"],
      template_literal: ["template"],
    };
    expect(accepts("optional_expression", ["base", "?.", "field", ".", "field", "args"], stubs)).toBe(true);
    expect(accepts("optional_expression", ["call", "?.", "[", "index", "]"], stubs)).toBe(true);
    expect(accepts("optional_expression", ["?.", "field"], stubs)).toBe(false);
  });

  it("derives indexed and mapped types with the required colon", () => {
    expect(accepts("postfix_type", ["T", "[", "K", "]"], {
      primary_type: ["T"], type: ["K"], type_reference: ["T"],
    })).toBe(true);
    const stubs = { binding_identifier: ["K"], type: ["T", "V"] };
    expect(accepts("mapped_type", ["{", "[", "K", "in", "T", "]", ":", "V", "}"], stubs)).toBe(true);
    expect(accepts("mapped_type", ["{", "[", "K", "in", "T", "]", "V", ";", "}"], stubs)).toBe(false);
    expect(accepts("mapped_type", ["{", "[", "K", "in", "T", "as", "V", "]", "?", ":", "V", "}"], stubs)).toBe(true);
  });

  it("separates type members by a newline, comma, or semicolon", () => {
    const stubs = { type_member: ["first", "second"] };
    expect(accepts("type_body", ["first", "second"], stubs, [1])).toBe(true);
    expect(accepts("type_body", ["first", ",", "second"], stubs)).toBe(true);
    expect(accepts("type_body", ["first", ";", "second", ";"], stubs)).toBe(true);
    expect(accepts("type_body", ["first", "second"], stubs)).toBe(false);
  });

  it("derives template literals with one or several substitutions", () => {
    const stubs = { template_characters: ["text"], expression: ["expr"], type: ["T"] };
    expect(accepts("substitution_template", ["`", "text", "${", "expr", "}", "text", "`"], stubs)).toBe(true);
    expect(accepts("substitution_template", ["`", "${", "expr", "}", "${", "expr", "}", "`"], stubs)).toBe(true);
    expect(accepts("template_literal_type", ["`", "${", "T", "}", "`"], stubs)).toBe(true);
    expect(accepts("template_literal_type", ["`", "text", "`"], stubs)).toBe(true);
    expect(accepts("template_literal_type", ["`", "`", "${", "T", "}", "`", "`"], stubs)).toBe(false);
  });

  it("derives mixed parameters and generator functions", () => {
    const parameters = { required_parameter: ["required"], optional_parameter: ["optional"], rest_parameter: ["rest"] };
    expect(accepts("parameter_list", ["required", ",", "optional", ",", "rest"], parameters)).toBe(true);
    expect(accepts("parameter_list", ["rest", ",", "required"], parameters)).toBe(false);
    const declaration = {
      binding_identifier: ["name"], type_parameters: ["types"], parameter_list: ["params"],
      return_type_annotation: ["returnType"], function_body: ["body"],
    };
    expect(accepts("function_declaration", ["function", "*", "name", "(", "params", ")", "{", "}"], declaration)).toBe(true);
    expect(accepts("function_expression", ["function", "*", "(", ")", "{", "}"], declaration)).toBe(true);
  });

  it("derives async functions and generators without a line break after async", () => {
    const stubs = {
      binding_identifier: ["name"], type_parameters: ["types"], parameter_list: ["params"],
      return_type_annotation: ["returnType"], function_body: ["body"],
    };
    const named = ["async", "function", "name", "(", "params", ")", "{", "}"];
    expect(accepts("function_declaration", named, stubs)).toBe(true);
    expect(accepts("function_declaration", ["async", "function", "*", "name", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("function_expression", ["async", "function", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("function_expression", ["async", "function", "*", "(", ")", "{", "}"], stubs)).toBe(true);
    expect(accepts("function_declaration", named, stubs, [1])).toBe(false);
  });

  it("derives bodyless function signatures without permitting bodyless expressions", () => {
    const stubs = {
      binding_identifier: ["name"], type_parameters: ["types"], parameter_list: ["params"],
      return_type_annotation: ["returnType"], function_body: ["body"],
    };
    const signature = ["function", "name", "(", "params", ")", "returnType", ";"];
    expect(accepts("function_declaration", signature, stubs)).toBe(true);
    expect(accepts("function_declaration", ["async", ...signature], stubs)).toBe(true);
    expect(accepts("function_declaration", ["function", "name", "(", ")", "<ASI>"], stubs)).toBe(true);
    expect(accepts("ambient_declaration", ["declare", ...signature], {
      ...stubs,
      class_declaration: ["class"], lexical_declaration: ["lexical"],
      type_alias_declaration: ["alias"], interface_declaration: ["interface"],
      enum_declaration: ["enum"], namespace_declaration: ["namespace"],
      ambient_module_declaration: ["module"], ambient_global_declaration: ["global"],
    })).toBe(true);
    expect(accepts("function_expression", signature, stubs)).toBe(false);
    expect(accepts("function_declaration", ["function", "name", "(", ")"], stubs)).toBe(false);
  });

  it("derives async arrows without allowing forbidden line breaks or bare generic parameters", () => {
    const stubs = {
      binding_identifier: ["x", "async"], type_parameters: ["types"],
      unique_formal_parameters: ["params"], parameter_list: ["typed"],
      return_type_annotation: ["returnType"], concise_body: ["body"],
    };
    expect(accepts("arrow_function", ["async", "x", "=>", "body"], stubs)).toBe(true);
    expect(accepts("arrow_function", ["async", "(", "typed", ")", "returnType", "=>", "body"], stubs)).toBe(true);
    expect(accepts("arrow_function", ["async", "types", "(", "typed", ")", "=>", "body"], stubs)).toBe(true);
    expect(accepts("arrow_function", ["x", "=>", "body"], stubs)).toBe(true);
    expect(accepts("arrow_function", ["async", "=>", "body"], stubs)).toBe(true);
    expect(accepts("arrow_function", ["async", "types", "x", "=>", "body"], stubs)).toBe(false);
    expect(accepts("arrow_function", ["async", "x", "returnType", "=>", "body"], stubs)).toBe(false);
    expect(accepts("arrow_function", ["async", "x", "=>", "body"], stubs, [1])).toBe(false);
    expect(accepts("arrow_function", ["async", "x", "=>", "body"], stubs, [2])).toBe(false);
  });

  it("derives negative numeric and bigint literal types", () => {
    const stubs = { string_literal: ["string"], boolean_literal: ["true"] };
    expect(accepts("literal_type", ["-", "1"], stubs)).toBe(true);
    expect(accepts("literal_type", ["-", "1", "n"], stubs)).toBe(true);
    expect(accepts("literal_type", ["-", "0x", "F"], stubs)).toBe(true);
    expect(accepts("literal_type", ["+", "1"], stubs)).toBe(false);
    expect(accepts("literal_type", ["-", "string"], stubs)).toBe(false);
  });

  it("derives import-based and qualified type queries", () => {
    const stubs = {
      identifier_name: ["value", "member"], private_identifier: ["#member"],
      type: ["module"], type_arguments: ["args"], import_type_attributes: ["attributes"],
    };
    expect(accepts("type_query", ["typeof", "import", "(", "module", ")"], stubs)).toBe(true);
    expect(accepts("type_query", ["typeof", "import", "(", "module", ",", "attributes", ")", ".", "member"], stubs)).toBe(true);
    expect(accepts("type_query", ["typeof", "value", ".", "member", "args"], stubs)).toBe(true);
    expect(accepts("type_query", ["typeof", "import", "(", "module"], stubs)).toBe(false);
    expect(accepts("type_query", ["typeof", "value", ".", "import", "(", "module", ")"], stubs)).toBe(false);
    expect(accepts("type_query", ["typeof", "value", "args"], stubs, [2])).toBe(false);
  });

  it("uses explicit or inserted semicolons without allowing arbitrary omissions", () => {
    expect(accepts("expression_statement", ["expr", ";"], { expression: ["expr"] })).toBe(true);
    expect(accepts("expression_statement", ["expr", "<ASI>"], { expression: ["expr"] })).toBe(true);
    expect(accepts("expression_statement", ["expr"], { expression: ["expr"] })).toBe(false);
    expect(accepts("type_alias_declaration", ["type", "name", "=", "T", "<ASI>"], {
      binding_identifier: ["name"], type_parameters: ["params"], type: ["T"],
    })).toBe(true);
    expect(accepts("iteration_statement", ["for", "(", "var", "decl", ";", "expr", ";", "expr", ")", "stmt"], {
      expression: ["expr"], statement: ["stmt"], variable_declaration_list: ["decl"],
      binding_identifier: ["name"], type_annotation: ["annotation"],
    })).toBe(true);
  });

  it("derives numeric literals with valid separators and bigint bases", () => {
    expect(accepts("numeric_literal", ["0B", "1", "_", "0", "n"], {})).toBe(true);
    expect(accepts("numeric_literal", ["1", ".", "5", "e", "-", "2"], {})).toBe(true);
    expect(accepts("numeric_literal", ["0", "n"], {})).toBe(true);
    expect(accepts("numeric_literal", ["1", ".", "5", "n"], {})).toBe(false);
    expect(accepts("numeric_literal", ["1", "_", "_", "2"], {})).toBe(false);
    expect(accepts("numeric_literal", ["0b", "_", "1"], {})).toBe(false);
  });

  it("includes ECMAScript identifier punctuation and Unicode classes", () => {
    expect(accepts("identifier_name", ["$", "_", "<Unicode ID_Continue>"], {})).toBe(true);
    expect(accepts("identifier_name", ["_"], {})).toBe(true);
    expect(accepts("identifier_name", ["<Unicode ID_Start>"], {})).toBe(true);
    expect(accepts("identifier_name", ["\\", "u", "0", "0", "6", "1"], {})).toBe(true);
    expect(accepts("identifier_name", ["\\", "u", "0", "0", "6"], {})).toBe(false);
  });

  it("derives strings with escaped characters and rejects malformed escapes", () => {
    expect(accepts("string_literal", ['"', "a", "\\", "n", '"'], {})).toBe(true);
    expect(accepts("string_literal", ["'", "\\", "x", "4", "1", "'"], {})).toBe(true);
    expect(accepts("string_literal", ['"', "\\", "u", "0", "0", "4", "1", '"'], {})).toBe(true);
    expect(accepts("string_literal", ['"', "\\", "x", "G", "1", '"'], {})).toBe(false);
    expect(accepts("string_literal", ['"', "a"], {})).toBe(false);
  });

  it("derives escaped template characters without swallowing substitutions", () => {
    expect(accepts("template_character", ["\\", "n"], {})).toBe(true);
    expect(accepts("template_character", ["$"], {})).toBe(true);
    expect(accepts("template_character", ["`"], {})).toBe(false);
  });

  it("derives regex literals with escapes and character classes", () => {
    expect(accepts("regular_expression_literal", ["/", "a", "/"], {})).toBe(true);
    expect(accepts("regular_expression_literal", ["/", "\\", "/", "/"], {})).toBe(true);
    expect(accepts("regular_expression_literal", ["/", "[", "a", "/", "b", "]", "/"], {})).toBe(true);
    expect(accepts("regular_expression_literal", ["/", "/"], {})).toBe(false);
    expect(accepts("regular_expression_literal", ["/", "*", "/"], {})).toBe(false);
  });
});
