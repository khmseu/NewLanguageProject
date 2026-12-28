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

  it("defines expression groups for all delimiter pairs", () => {
    const source = readFileSync(
      new URL("../docs/design-research/Expression.ebnf", import.meta.url),
      "utf8",
    );
    expect(source).toContain("parenthesized_expression = '(', expression, ')' ;");
    expect(source).toContain("bracketed_expression = '[', expression, ']' ;");
    expect(source).toContain("braced_expression = '{', expression, '}' ;");
    expect(source).toMatch(
      /operand\s*=[\s\S]*?parenthesized_expression[\s\S]*?bracketed_expression[\s\S]*?braced_expression\s*;/,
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
});
