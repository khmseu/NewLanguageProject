/**
 * Generate one indexed HTML railroad reference from the next-level EBNF grammar.
 * The parser intentionally implements the small Grammar.ebnf expression subset:
 * alternatives, sequences, optional groups, repetitions and literal/pseudo terminals.
 * @module
 */

import { readFile, writeFile } from "node:fs/promises";
import rr from "railroad-diagrams";

const sourceUrl = new URL(
  "../docs/design-research/Grammar.ebnf",
  import.meta.url,
);
const outputUrl = new URL(
  "../docs/design-research/Grammar-railroad.html",
  import.meta.url,
);

/**
 * Parse the source into named production RHS strings.
 * Comments are removed before production boundaries are located.
 * @returns {Promise<Map<string, string>>} Production names and their RHS text.
 * @throws {SyntaxError} If a named production cannot be found or closed.
 */
async function readProductions() {
  let source = await readFile(sourceUrl, "utf8");
  source = source.replace(/\(\*[\s\S]*?\*\)/g, "");

  const starts = [...source.matchAll(/^([a-z_][a-z0-9_]*)\s*\r?\n\s*=/gm)];
  const productions = new Map();

  for (let index = 0; index < starts.length; index += 1) {
    const match = starts[index];
    const name = match[1];
    const equals = match.index + match[0].lastIndexOf("=");
    const end =
      index + 1 < starts.length ? starts[index + 1].index : source.length;
    const segment = source.slice(equals + 1, end);
    const terminator = segment.lastIndexOf(";");
    if (terminator < 0) {
      throw new SyntaxError(`Production ${name} has no terminating semicolon`);
    }
    productions.set(name, segment.slice(0, terminator).trim());
  }

  if (productions.size === 0) {
    throw new SyntaxError("No productions found in Grammar.ebnf");
  }
  return productions;
}

/**
 * Convert one EBNF expression into railroad-diagram components.
 * @param {string} text - EBNF RHS text.
 * @param {Set<string>} names - Defined production names.
 * @returns {{components: import("railroad-diagrams").DiagramItem[], unresolved: Set<string>}}
 *   Parsed component list and external or undefined bare references.
 * @throws {SyntaxError} If brackets or parentheses are unclosed.
 */
function parseExpression(text, names) {
  const unresolved = new Set();
  const parser = new EbnfParser(text, names, unresolved);
  const expression = parser.parseChoice();
  parser.skipWhitespace();
  if (!parser.atEnd()) {
    throw new SyntaxError(
      `Unexpected Grammar.ebnf text at offset ${parser.position}: ${parser.remaining()}`,
    );
  }
  return {
    components: expression instanceof Array ? expression : [expression],
    unresolved,
  };
}

class EbnfParser {
  /**
   * @param {string} text - EBNF expression text.
   * @param {Set<string>} names - Defined production names.
   * @param {Set<string>} unresolved - Accumulator for undefined references.
   */
  constructor(text, names, unresolved) {
    this.text = text;
    this.names = names;
    this.unresolved = unresolved;
    this.position = 0;
  }

  /** @returns {boolean} Whether the parser reached end of the expression. */
  atEnd() {
    return this.position >= this.text.length;
  }

  /** @returns {number} Current parser offset. */
  getPosition() {
    return this.position;
  }

  /** @returns {string} Text remaining after the current offset. */
  remaining() {
    return this.text.slice(this.position).trim();
  }

  /** Skip whitespace and EBNF sequence separators. */
  skipWhitespace() {
    while (!this.atEnd()) {
      if (/\s/.test(this.text[this.position])) {
        this.position += 1;
      } else if (this.text[this.position] === ",") {
        this.position += 1;
      } else {
        break;
      }
    }
  }

  /**
   * Parse top-level alternatives.
   * @returns {object} Railroad component.
   */
  parseChoice() {
    const choices = [this.parseSequence()];
    while (!this.atEnd()) {
      this.skipWhitespace();
      if (this.text[this.position] !== "|") break;
      this.position += 1;
      choices.push(this.parseSequence());
    }
    if (choices.length === 1) return choices[0];
    return rr.Choice(0, ...choices);
  }

  /**
   * Parse comma-separated or implicit concatenation.
   * @returns {object} Railroad component.
   */
  parseSequence() {
    const items = [];
    while (!this.atEnd()) {
      this.skipWhitespace();
      const character = this.text[this.position];
      if (
        character === "|" ||
        character === ")" ||
        character === "]" ||
        character === "}"
      ) {
        break;
      }
      items.push(this.parseAtom());
    }
    if (items.length === 0) return rr.Skip();
    if (items.length === 1) return items[0];
    return rr.Sequence(...items);
  }

  /**
   * Parse one atom: terminal, pseudo-terminal, reference, optional or repetition.
   * @returns {object} Railroad component.
   * @throws {SyntaxError} If a closing delimiter is missing.
   */
  parseAtom() {
    this.skipWhitespace();
    if (this.atEnd()) return rr.Skip();

    const character = this.text[this.position];
    if (character === "'") {
      this.position += 1;
      let value = "";
      while (!this.atEnd() && this.text[this.position] !== "'") {
        value += this.text[this.position];
        this.position += 1;
      }
      if (this.atEnd()) {
        throw new SyntaxError("Unclosed quoted EBNF terminal");
      }
      this.position += 1;
      return rr.Terminal(value);
    }

    if (character === "?") {
      this.position += 1;
      const end = this.text.indexOf("?", this.position);
      if (end < 0) {
        throw new SyntaxError("Unclosed pseudo-terminal");
      }
      const value = this.text
        .slice(this.position, end)
        .replace(/\s+/g, " ")
        .trim();
      this.position = end + 1;
      return rr.Terminal(value);
    }

    if (character === "[") {
      this.position += 1;
      const child = this.parseChoiceUntil("]");
      return rr.Optional(child);
    }

    if (character === "{") {
      this.position += 1;
      const child = this.parseChoiceUntil("}");
      return rr.ZeroOrMore(child);
    }

    if (character === "(") {
      this.position += 1;
      const child = this.parseChoiceUntil(")");
      return rr.Group(child);
    }

    const match = /^[A-Za-z_][A-Za-z0-9_]*/.exec(
      this.text.slice(this.position),
    );
    if (!match) {
      throw new SyntaxError(
        `Unsupported EBNF atom at offset ${this.position}: ${this.remaining()}`,
      );
    }
    const name = match[0];
    this.position += name.length;

    if (this.names.has(name)) {
      return rr.NonTerminal(name, { href: `#${name}` });
    }
    this.unresolved.add(name);
    const externalHref =
      name === "identifier" || name === "EOF"
        ? "Lexer.ebnf"
        : name === "expression"
          ? "Parser.ebnf"
          : undefined;
    return rr.NonTerminal(name, externalHref ? { href: externalHref } : {});
  }

  /**
   * Parse a grouped expression until a matching closing delimiter.
   * @param {string} closing - Closing character.
   * @returns {object} Railroad component.
   * @throws {SyntaxError} If the closing delimiter is missing.
   */
  parseChoiceUntil(closing) {
    this.skipWhitespace();
    const choices = [this.parseSequence()];
    while (!this.atEnd()) {
      this.skipWhitespace();
      if (this.text[this.position] === "|") {
        this.position += 1;
        choices.push(this.parseSequence());
      } else {
        break;
      }
    }
    this.skipWhitespace();
    if (this.text[this.position] !== closing) {
      throw new SyntaxError(`Missing closing EBNF delimiter ${closing}`);
    }
    this.position += 1;
    if (choices.length === 1) return choices[0];
    return rr.Choice(0, ...choices);
  }
}

async function main() {
  const productions = await readProductions();
  const names = new Set(productions.keys());
  const allUnresolved = new Set();
  const sections = [];

  for (const [name, rhs] of productions) {
    const parsed = parseExpression(rhs, names);
    for (const reference of parsed.unresolved) allUnresolved.add(reference);
    const diagram = rr.Diagram(...parsed.components);
    const svg = diagram.toString({
      ESCAPE_HTML: true,
    });
    sections.push(
      `<section id="${name}"><h2>${name}</h2>` +
        `<p class="source">Grammar.ebnf</p>` +
        `<div class="diagram" role="img" aria-label="${name} railroad diagram">${svg}</div></section>`,
    );
  }

  const index = [...productions.keys()]
    .sort((left, right) => left.localeCompare(right))
    .map(
      (name) =>
        `<li><a href="#${name}">${name}</a>${
          name === "compilation_unit"
            ? ' <span class="root-label">root</span>'
            : ""
        }</li>`,
    )
    .join("\n");

  const unresolved = [...allUnresolved]
    .filter(
      (name) =>
        name !== "identifier" && name !== "expression" && name !== "EOF",
    )
    .sort((left, right) => left.localeCompare(right));

  const unresolvedList =
    unresolved.length === 0
      ? ""
      : `<p class="missing-list"><strong>Undefined bare references:</strong> ${unresolved
          .map((name) => `<code>${name}</code>`)
          .join(", ")}</p>`;

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Grammar EBNF railroad diagrams</title>
<style>
* { box-sizing: border-box; }
body { margin: 0; color: #172433; background: #f7f9fc; font: 16px system-ui, sans-serif; }
main { max-width: 1440px; margin: auto; padding: 24px; }
h1 { margin: 0 0 8px; }
a { color: #07599c; }
a:focus-visible, summary:focus-visible { outline: 3px solid #e48312; outline-offset: 3px; }
.intro { max-width: 960px; color: #425569; }
.legend { display: flex; flex-wrap: wrap; gap: 10px 24px; margin: 18px 0; }
.key { display: inline-block; width: 20px; height: 15px; margin-right: 7px; vertical-align: middle; border: 2px solid; }
.terminal-key { border-radius: 9px; background: #d7edff; border-color: #145a8d; }
.production-key { background: #e4f2dc; border-color: #3a6e2b; }
.missing-key { background: #fff0d3; border: 2px dashed #9b4600; }
.missing-list { padding: 12px 16px; border-left: 4px solid #9b4600; background: #fff6e6; line-height: 1.8; }
details { margin: 20px 0; }
summary { cursor: pointer; font-weight: 650; }
nav ul { columns: 3 240px; list-style: none; padding: 0; }
nav li { margin: 4px 0; break-inside: avoid; }
section { scroll-margin-top: 16px; border-top: 1px solid #d5dee7; padding: 18px 0 24px; }
section h2 { margin: 0; font-size: 1.2rem; overflow-wrap: anywhere; }
.source { margin: 4px 0 10px; color: #536779; font-size: .85rem; }
.root-label { font: 600 .75rem system-ui; color: #5a3a00; background: #ffe2a2; border-radius: 12px; padding: 3px 8px; vertical-align: middle; }
.diagram { overflow-x: auto; }
svg.railroad-diagram { display: block; max-width: none; height: auto; background: white; }
svg.railroad-diagram path { stroke: #34495e; stroke-width: 2; fill: none; }
svg.railroad-diagram text { font: bold 14px monospace; text-anchor: middle; white-space: pre; fill: #172433; }
svg.railroad-diagram rect { stroke-width: 2; }
svg.railroad-diagram g.terminal rect { fill: #d7edff; stroke: #145a8d; }
svg.railroad-diagram g.non-terminal rect { fill: #e4f2dc; stroke: #3a6e2b; }
svg.railroad-diagram g.non-terminal.missing rect { fill: #fff0d3; stroke: #9b4600; stroke-dasharray: 5 3; }
svg.railroad-diagram a:hover text { text-decoration: underline; }
</style>
</head>
<body><main>
<h1>Grammar EBNF railroad diagrams</h1>
<p class="intro">Incomplete next-language grammar from <a href="Grammar.ebnf">Grammar.ebnf</a>. These diagrams preserve the approved/tentative status of the source: unresolved expressions, semantic requirements and external lexer/parser references remain explicitly incomplete. Select a defined production to jump to it.</p>
<div class="legend" aria-label="Diagram legend">
<span><span class="key terminal-key"></span>Terminal or pseudo-terminal</span>
<span><span class="key production-key"></span>Defined production</span>
</div>
${unresolvedList}
<details open><summary>Production index (${productions.size})</summary><nav aria-label="Production index"><ul>
${index}
</ul></nav></details>
${sections.join("\n")}
</main></body>
</html>
`;

  await writeFile(outputUrl, html, "utf8");
  console.log(`Wrote ${outputUrl.pathname}: ${productions.size} productions`);
}

await main();
