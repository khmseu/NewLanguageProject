import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

const designResearchUrl = new URL("../docs/design-research/", import.meta.url);
const sources = readdirSync(designResearchUrl)
  .filter((file) => file.endsWith(".ebnf"))
  .sort()
  .map((file) => {
    const name = file.slice(0, -".ebnf".length);
    const source = readFileSync(new URL(file, designResearchUrl), "utf8");
    return {
      name,
      htmlUrl: new URL(
        `../docs/design-research/${name}-railroad.html`,
        import.meta.url,
      ),
      markdownUrl: new URL(
        `../docs/design-research/${name}-railroad.md`,
        import.meta.url,
      ),
      productionNames: [
        ...source.matchAll(/^([A-Za-z_][A-Za-z0-9_]*)\s*=/gm),
      ].map((match) => match[1]),
    };
  });

describe("EBNF railroad references", () => {
  it("reaches every experimental production from the TypeScript source file", () => {
    const source = readFileSync(
      new URL("../docs/design-research/Experimental.ebnf", import.meta.url),
      "utf8",
    ).replace(/\(\*[\s\S]*?\*\)/g, "");
    const matches = [...source.matchAll(/^([A-Za-z_][A-Za-z0-9_]*)\s*=/gm)];
    const names = new Set(matches.map((match) => match[1]!));
    const graph = new Map<string, string[]>();
    for (const [index, match] of matches.entries()) {
      const rhs = source.slice(
        match.index + match[0].length,
        matches[index + 1]?.index ?? source.length,
      );
      const tokens =
        rhs.match(/'[^']*'|"[^"]*"|\?[^?]*\?|[A-Za-z_][A-Za-z0-9_]*/g) ?? [];
      graph.set(match[1]!, tokens.filter((token) => names.has(token)));
    }

    const visited = new Set<string>();
    const pending = ["typescript_source_file"];
    while (pending.length > 0) {
      const name = pending.pop()!;
      if (visited.has(name)) continue;
      visited.add(name);
      pending.push(...(graph.get(name) ?? []));
    }
    expect([...names].filter((name) => !visited.has(name)).sort()).toEqual([]);

    expect(graph.get("module_item")).toEqual(
      expect.arrayContaining([
        "import_alias_declaration",
        "import_require_declaration",
        "export_assignment",
      ]),
    );
    expect(graph.get("type_operator")).toEqual(
      expect.arrayContaining(["infer_type", "postfix_type"]),
    );
    expect(graph.get("import_type")).toContain("import_type_attributes");
    expect(graph.get("unary_expression")).toContain("ts_type_assertion");
    expect(graph.get("relational_expression")).toEqual(
      expect.arrayContaining(["type", "const_type"]),
    );
  });

  it("preserves the syntax of connected TypeScript constructs", () => {
    const source = readFileSync(
      new URL("../docs/design-research/Experimental.ebnf", import.meta.url),
      "utf8",
    ).replace(/\(\*[\s\S]*?\*\)/g, "");
    const matches = [...source.matchAll(/^([A-Za-z_][A-Za-z0-9_]*)\s*=/gm)];
    const rules = new Map(
      matches.map((match, index) => [
        match[1]!,
        source
          .slice(
            match.index + match[0].length,
            matches[index + 1]?.index ?? source.length,
          )
          .trim()
          .replace(/;\s*$/, "")
          .replace(/\s+/g, " "),
      ]),
    );
    expect(rules.get("const_type")).toBe("'const'");
    expect(rules.get("export_assignment")).toBe(
      "'export', '=', assignment_expression, semicolon",
    );
    expect(rules.get("import_type_attributes")).toBe(
      "'{', 'with', ':', import_type_attribute_entries, [ ',' ], '}'",
    );
    expect(rules.get("arguments")).toContain("[ type_arguments ]");
    expect(rules.get("call_expression")).toContain(
      "'import', '.', 'defer', import_call_arguments",
    );
    expect(rules.get("ts_type_assertion")).toBe(
      "'<', type, '>', unary_expression",
    );
    expect(rules.get("arrow_parameters")).toMatch(/\bparameter_list\b/);
    expect(rules.get("relational_expression")).toContain(
      "? no line terminator here ?, ( 'as' | 'satisfies' )",
    );
  });

  it("labels every production with no incoming references as a root", () => {
    const source = readFileSync(
      new URL("../docs/design-research/Experimental.ebnf", import.meta.url),
      "utf8",
    );
    const matches = [...source.matchAll(/^([A-Za-z_][A-Za-z0-9_]*)\s*=/gm)];
    const names = new Set(matches.map((match) => match[1]!));
    const incoming = new Set();

    for (let index = 0; index < matches.length; index += 1) {
      const match = matches[index]!;
      const start = match.index + match[0].length;
      const end =
        matches[index + 1]?.index ?? source.length;
      let rhs = source.slice(start, end).replace(/\(\*[\s\S]*?\*\)/g, "");
      let quoted = "";
      let cleaned = "";
      for (let position = 0; position < rhs.length; position += 1) {
        const character = rhs[position];
        if (quoted) {
          if (character === quoted) quoted = "";
          continue;
        }
        if (character === "'" || character === '"' || character === "?") {
          quoted = character;
        } else {
          cleaned += character;
        }
      }
      rhs = cleaned;
      for (const reference of rhs.matchAll(/\b[A-Za-z_][A-Za-z0-9_]*\b/g)) {
        if (names.has(reference[0])) incoming.add(reference[0]);
      }
    }

    const roots = [...names].filter((name) => !incoming.has(name)).sort();
    expect(roots.length).toBeGreaterThan(0);

    const markdown = readFileSync(
      new URL("../docs/design-research/Experimental-railroad.md", import.meta.url),
      "utf8",
    );
    const labeledRoots = [...markdown.matchAll(/^- \[`([^`]+)`\]\([^)]*\) \(root\)$/gm)]
      .map((match) => match[1])
      .sort();
    expect(labeledRoots).toEqual(roots);
  });

  it.each(sources)("$name includes every source production", ({
    name,
    htmlUrl,
    markdownUrl,
    productionNames,
  }) => {
    const htmlExists = existsSync(htmlUrl);
    const markdownExists = existsSync(markdownUrl);
    expect(htmlExists).toBe(true);
    expect(markdownExists).toBe(true);
    if (!htmlExists || !markdownExists) return;

    const html = readFileSync(htmlUrl, "utf8");
    const markdown = readFileSync(markdownUrl, "utf8");
    const diagrams = [
      ...markdown.matchAll(/^```mermaid\n([\s\S]*?)^```$/gm),
    ];
    expect(markdown).toContain(`# ${name} EBNF Mermaid diagrams`);
    expect(diagrams).toHaveLength(productionNames.length);
    expect([...html.matchAll(/<section id="/g)]).toHaveLength(
      productionNames.length,
    );
    for (const name of productionNames) {
      expect(markdown).toContain(`## ${name}`);
    }
    for (const [, diagram] of diagrams) {
      expect(diagram).toMatch(/^flowchart LR\n/);
      expect(diagram).toContain("startNode([Start])");
      expect(diagram).toContain("endNode([End])");
    }
  });

  it("renders optional and repeated paths", () => {
    const parserMarkdown = readFileSync(
      new URL("../docs/design-research/Parser-railroad.md", import.meta.url),
      "utf8",
    );
    expect(parserMarkdown).toContain("-->|skip|");
    expect(parserMarkdown).toContain("-->|repeat|");
  });

  it("defines one production per parse-tree node kind", () => {
    const source = readFileSync(
      new URL("../docs/design-research/Expression.ebnf", import.meta.url),
      "utf8",
    ).replace(/\(\*[\s\S]*?\*\)/g, "");
    const rules = new Map(
      [...source.matchAll(/^(\w+)\s*=\s*([\s\S]*?)\s;$/gm)].map(
        (match) => [match[1], match[2]!.replace(/\s+/g, " ")],
      ),
    );
    const operators = [...rules.values()].flatMap((rhs) => {
      const match = /^expression, ('[^']+'|\? [^?]+ \?), expression$/.exec(rhs);
      return match ? [match[1]] : [];
    });
    expect(operators.sort()).toEqual(
      [
        "? inserted APPLY operator ?",
        ..."# . -> @ ++ -- ! ~ ** * / % + - << >> & ^ | < <= > >= == != && || <- ? : :: = := ::= += -= *= /= %= &= |= ^= <<= >>= ... , ;"
          .split(" ")
          .map((spelling) => `'${spelling}'`),
      ].sort(),
    );
    expect(rules.get("parenthesized_expression")).toBe("'(', expression, ')'");
    expect(rules.get("bracketed_expression")).toBe("'[', expression, ']'");
    expect(rules.get("braced_expression")).toBe("'{', expression, '}'");
    const alternatives = rules.get("expression")?.split(/\s*\|\s*/);
    expect(alternatives?.sort()).toEqual(
      [...rules.keys()].filter((name) => name !== "expression").sort(),
    );
  });

  it("shows EBNF comments next to what they describe", () => {
    const read = (file: string) =>
      readFileSync(
        new URL(`../docs/design-research/${file}`, import.meta.url),
        "utf8",
      );
    const markdown = read("Expression-railroad.md");
    const html = read("Expression-railroad.html");

    const section = markdown.split(/^## /m).find((part) =>
      part.startsWith("add_expression\n"),
    );
    expect(section).toContain("Addition.");
    expect(html).toMatch(
      /<section id="add_expression">(?:(?!<\/section>)[\s\S])*Addition\./,
    );
    // Detached file comments belong to no production but must still appear.
    for (const output of [markdown, html]) {
      expect(output).toContain("Shapes of the finished parse tree");
    }
  });

  it("renders undefined productions with a distinct missing style", () => {
    const markdown = readFileSync(
      new URL(
        "../docs/design-research/Lexer-railroad.md",
        import.meta.url,
      ),
      "utf8",
    );
    const html = readFileSync(
      new URL(
        "../docs/design-research/Lexer-railroad.html",
        import.meta.url,
      ),
      "utf8",
    );
    expect(markdown).toContain("classDef missing");
    expect(markdown).toContain("valid_unicode_scalar");
    expect(html).toContain("missing-key");
    expect(html).toMatch(
      /<g class="non-terminal missing"[\s\S]*?valid_unicode_scalar/,
    );
  });

  it("renders numeric EBNF repetitions as fixed-length paths", () => {
    const lexerMarkdown = readFileSync(
      new URL("../docs/design-research/Lexer-railroad.md", import.meta.url),
      "utf8",
    );
    const translatedEscape = lexerMarkdown.match(
      /## translated_unicode_escape\n\n[\s\S]*?```mermaid\n([\s\S]*?)\n```/,
    )?.[1];
    expect(translatedEscape).toBeDefined();
    expect(translatedEscape?.match(/hexadecimal_digit/g)).toHaveLength(12);
    expect(translatedEscape).not.toContain("-->|repeat|");
  });

  it("links parser references to lexer productions", () => {
    const parserHtml = readFileSync(
      new URL("../docs/design-research/Parser-railroad.html", import.meta.url),
      "utf8",
    );
    const parserMarkdown = readFileSync(
      new URL("../docs/design-research/Parser-railroad.md", import.meta.url),
      "utf8",
    );
    expect(parserHtml).toContain(
      'href="./Lexer-railroad.html#identifier_token"',
    );
    expect(parserMarkdown).toContain("classDef external");
    expect(parserMarkdown).toContain("External references:");
    expect(parserHtml).toContain("external-list");
  });

  it("includes DEC-104 attribute precedence in the parser reference", () => {
    const parserSource = readFileSync(
      new URL("../docs/design-research/Parser.ebnf", import.meta.url),
      "utf8",
    );
    const parserMarkdown = readFileSync(
      new URL("../docs/design-research/Parser-railroad.md", import.meta.url),
      "utf8",
    );
    expect(parserSource).toContain("attribute_level\n  = '@' ;");
    expect(parserSource).not.toContain("@ has no precedence entry");
    expect(parserMarkdown).toContain("## attribute_level");
  });

  it("defines TypeScript import and export from clauses", () => {
    const source = readFileSync(
      new URL("../docs/design-research/Experimental.ebnf", import.meta.url),
      "utf8",
    );
    expect(source).toContain("from_clause");
    expect(source).toContain("'from', module_specifier");
    expect(source).toMatch(/^import_declaration\s*=/m);
    expect(source).toMatch(/^export_declaration\s*=/m);
  });

  it("defines a TypeScript source-file entry production", () => {
    const source = readFileSync(
      new URL("../docs/design-research/Experimental.ebnf", import.meta.url),
      "utf8",
    );
    expect(source).toMatch(/^typescript_source_file\s*=/m);
    expect(source).toContain("{ module_item }");
  });

  it("defines previously unresolved ECMAScript grammar helpers", () => {
    const source = readFileSync(
      new URL("../docs/design-research/Experimental.ebnf", import.meta.url),
      "utf8",
    );
    expect(source).toMatch(/^initializer\s*=/m);
    expect(source).toMatch(/^template_characters\s*=/m);
    expect(source).toMatch(/^template_literal_head\s*=/m);
    expect(source).toMatch(/^template_literal_middle\s*=/m);
    expect(source).toMatch(/^template_literal_tail\s*=/m);
    expect(source).toMatch(/^binary_expression_operator\s*=/m);
  });
});
