/**
 * Generate per-production HTML and Markdown/Mermaid railroad references from
 * every design-research EBNF grammar. The shared parser supports alternatives,
 * sequences, fixed and variable repetition, terminals and references.
 * @module
 */

import { readFile, readdir, writeFile } from "node:fs/promises";
import rr from "railroad-diagrams";

const designResearchUrl = new URL("../docs/design-research/", import.meta.url);

/**
 * @typedef {object} EbnfComment
 * @property {number} start UTF-16 offset of the opening delimiter.
 * @property {number} end UTF-16 offset after the closing delimiter.
 * @property {string} text Comment content without delimiters or common indent.
 */

/**
 * @typedef {object} Production
 * @property {string} rhs Right-hand side with comments blanked.
 * @property {string[]} comments Comments directly above or inside it.
 * @property {string[]} notes Comments before it that a blank line or other
 *   text separates from it.
 */

/**
 * Locate comments, ignoring comment delimiters inside quoted terminals and
 * pseudo-terminals. Nested comments are not supported.
 * @param {string} source - EBNF text.
 * @returns {EbnfComment[]} Comments in source order.
 * @throws {SyntaxError} If a comment is not closed.
 */
function findComments(source) {
  const comments = [];
  const tokens = /'[^'\n]*'|"[^"\n]*"|\?[^?]*\?|\(\*/g;
  for (let match = tokens.exec(source); match; match = tokens.exec(source)) {
    if (match[0] !== "(*") continue;
    const close = source.indexOf("*)", match.index + 2);
    if (close < 0) throw new SyntaxError("Unclosed EBNF comment");
    const [first, ...rest] = source.slice(match.index + 2, close).split("\n");
    const indent = Math.min(
      ...rest.filter((line) => line.trim()).map((line) => line.search(/\S/)),
    );
    const text = [first.trim(), ...rest.map((line) => line.slice(indent))]
      .join("\n")
      .trim();
    comments.push({ start: match.index, end: close + 2, text });
    tokens.lastIndex = close + 2;
  }
  return comments;
}

/**
 * Parse the source into named productions and their comments.
 * Comments are blanked before production boundaries are located.
 * @param {URL} sourceUrl - EBNF source file.
 * @param {string} sourceName - Source basename without its extension.
 * @returns {Promise<{productions: Map<string, Production>, trailing: string[]}>}
 *   Productions by name, and comments after the last production.
 * @throws {SyntaxError} If a production or comment is not closed.
 */
async function readProductions(sourceUrl, sourceName) {
  const original = await readFile(sourceUrl, "utf8");
  const comments = findComments(original);
  let source = original;
  for (const { start, end } of comments) {
    source =
      source.slice(0, start) +
      source.slice(start, end).replace(/[^\n]/g, " ") +
      source.slice(end);
  }

  const starts = [...source.matchAll(/^([A-Za-z_][A-Za-z0-9_]*)\s*=/gm)];
  const productions = new Map();
  let previousEnd = 0;
  let nextComment = 0;

  for (let index = 0; index < starts.length; index += 1) {
    const match = starts[index];
    const name = match[1];
    const equals = match.index + match[0].lastIndexOf("=");
    const end =
      index + 1 < starts.length ? starts[index + 1].index : source.length;
    const segment = source.slice(equals + 1, end);
    const terminator = segment.lastIndexOf(";");
    if (terminator < 0) {
      throw new SyntaxError(
        `${sourceName}.ebnf production ${name} has no terminating semicolon`,
      );
    }
    const productionEnd = equals + 1 + terminator + 1;

    const preceding = [];
    const inside = [];
    while (comments[nextComment]?.start < productionEnd) {
      const comment = comments[nextComment++];
      (comment.start < match.index ? preceding : inside).push(comment);
    }
    // Walk upwards from the name: a blank line or other text detaches.
    let attachedFrom = preceding.length;
    let boundary = match.index;
    while (attachedFrom > 0) {
      const comment = preceding[attachedFrom - 1];
      const gap = original.slice(Math.max(comment.end, previousEnd), boundary);
      if (!/^[ \t\r]*\n?[ \t\r]*$/.test(gap)) break;
      boundary = comment.start;
      attachedFrom -= 1;
    }

    productions.set(name, {
      rhs: segment.slice(0, terminator).trim(),
      comments: [...preceding.slice(attachedFrom), ...inside].map(
        ({ text }) => text,
      ),
      notes: preceding.slice(0, attachedFrom).map(({ text }) => text),
    });
    previousEnd = productionEnd;
  }

  if (productions.size === 0) {
    throw new SyntaxError(`No productions found in ${sourceName}.ebnf`);
  }
  return {
    productions,
    trailing: comments.slice(nextComment).map(({ text }) => text),
  };
}

/**
 * Render comment texts as escaped HTML paragraphs.
 * @param {string[]} comments - Comment texts.
 * @returns {string} HTML, empty when there are no comments.
 */
function toHtmlComments(comments) {
  return comments
    .map(
      (text) =>
        `<p class="comment">${text
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")}</p>`,
    )
    .join("");
}

/**
 * Render comment texts as literal Markdown blocks, so that EBNF punctuation is
 * not interpreted as markup.
 * @param {string[]} comments - Comment texts.
 * @returns {string[]} One fenced block per comment.
 */
function toMarkdownComments(comments) {
  return comments.map((text) => `\`\`\`text\n${text}\n\`\`\``);
}

/**
 * Parse one EBNF expression into its syntax tree.
 * @param {string} text - EBNF RHS text.
 * @param {Set<string>} names - Defined production names.
 * @param {Map<string, string>} externalSources - Unique definitions in other
 *   EBNF files, mapped from production name to source basename.
 * @returns {{expression: EbnfNode, unresolved: Set<string>}}
 *   Parsed syntax tree and references.
 * @throws {SyntaxError} If an expression is malformed or unsupported.
 */
function parseExpression(text, names, externalSources) {
  const unresolved = new Set();
  const parser = new EbnfParser(text, names, externalSources, unresolved);
  const expression = parser.parseChoice();
  parser.skipWhitespace();
  if (!parser.atEnd()) {
    throw new SyntaxError(
      `Unexpected EBNF text at offset ${parser.position}: ${parser.remaining()}`,
    );
  }
  return {
    expression,
    unresolved,
  };
}

/**
 * @typedef {object} EbnfNode
 * @property {
 *   "empty"|"sequence"|"choice"|"optional"|"repeat"|"group"|
 *   "counted"|"terminal"|"pseudo"|"reference"
 * } kind Node form.
 * @property {EbnfNode[]} [items] Child expressions for sequences and choices.
 * @property {EbnfNode} [child] Child expression for optional, repeated and grouped forms.
 * @property {number} [count] Exact repetition count.
 * @property {string} [value] Terminal or pseudo-terminal label.
 * @property {string} [name] Reference name.
 * @property {boolean} [defined] Whether the reference resolves to a production.
 * @property {string} [sourceFile] External EBNF basename defining a reference.
 */

/**
 * Parse the supported EBNF expression forms into a syntax tree.
 */
class EbnfParser {
  /**
   * @param {string} text - EBNF expression text.
   * @param {Set<string>} names - Defined production names.
   * @param {Map<string, string>} externalSources - Unique definitions in other
   *   EBNF files, mapped from production name to source basename.
   * @param {Set<string>} unresolved - Accumulator for undefined references.
   */
  constructor(text, names, externalSources, unresolved) {
    this.text = text;
    this.names = names;
    this.externalSources = externalSources;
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
   * @returns {EbnfNode} Choice expression node.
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
    return { kind: "choice", items: choices };
  }

  /**
   * Parse comma-separated or implicit concatenation.
   * @returns {EbnfNode} Sequence expression node.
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
    if (items.length === 0) return { kind: "empty" };
    if (items.length === 1) return items[0];
    return { kind: "sequence", items };
  }

  /**
   * Parse one terminal, pseudo-terminal, reference, or grouped expression.
   * @returns {EbnfNode} Atom expression node.
   * @throws {SyntaxError} If a closing delimiter is missing.
   */
  parseAtom() {
    this.skipWhitespace();
    if (this.atEnd()) return { kind: "empty" };

    const character = this.text[this.position];
    if (/\d/.test(character)) {
      const countMatch = /^\d+/.exec(this.text.slice(this.position));
      const count = Number(countMatch[0]);
      const countEnd = this.position + countMatch[0].length;
      if (!Number.isSafeInteger(count) || count < 1) {
        throw new SyntaxError(`Invalid exact EBNF repetition count: ${countMatch[0]}`);
      }
      if (!/\s/.test(this.text[countEnd] ?? "")) {
        throw new SyntaxError(
          `Expected a space after exact EBNF repetition count ${countMatch[0]}`,
        );
      }
      this.position = countEnd;
      while (/\s/.test(this.text[this.position] ?? "")) this.position += 1;
      return { kind: "counted", count, child: this.parseAtom() };
    }

    if (character === "'" || character === '"') {
      this.position += 1;
      let value = "";
      while (!this.atEnd() && this.text[this.position] !== character) {
        value += this.text[this.position];
        this.position += 1;
      }
      if (this.atEnd()) {
        throw new SyntaxError("Unclosed quoted EBNF terminal");
      }
      this.position += 1;
      return { kind: "terminal", value };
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
      return { kind: "pseudo", value };
    }

    if (character === "[") {
      this.position += 1;
      const child = this.parseChoiceUntil("]");
      return { kind: "optional", child };
    }

    if (character === "{") {
      this.position += 1;
      const child = this.parseChoiceUntil("}");
      return { kind: "repeat", child };
    }

    if (character === "(") {
      this.position += 1;
      const child = this.parseChoiceUntil(")");
      return { kind: "group", child };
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

    if (name === "EOF") return { kind: "pseudo", value: name };

    const defined = this.names.has(name);
    const sourceName = this.externalSources.get(name);
    if (!defined && !sourceName) this.unresolved.add(name);
    return {
      kind: "reference",
      name,
      defined,
      sourceFile: defined ? undefined : sourceName,
    };
  }

  /**
   * Parse a grouped expression until a matching closing delimiter.
   * @param {string} closing - Closing character.
   * @returns {EbnfNode} Grouped expression node.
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
    return { kind: "choice", items: choices };
  }
}

/**
 * Convert one EBNF syntax tree to the existing railroad-diagrams component tree.
 * @param {EbnfNode} expression - Parsed expression.
 * @returns {import("railroad-diagrams").DiagramItem} Railroad component.
 */
function toRailroadComponent(expression) {
  switch (expression.kind) {
    case "empty":
      return rr.Skip();
    case "counted":
      return rr.Sequence(
        ...Array.from({ length: expression.count }, () =>
          toRailroadComponent(expression.child),
        ),
      );
    case "sequence":
      return rr.Sequence(...expression.items.map(toRailroadComponent));
    case "choice":
      return rr.Choice(0, ...expression.items.map(toRailroadComponent));
    case "optional":
      return rr.Optional(toRailroadComponent(expression.child));
    case "repeat":
      return rr.ZeroOrMore(toRailroadComponent(expression.child));
    case "group":
      return rr.Group(toRailroadComponent(expression.child));
    case "terminal":
    case "pseudo":
      return rr.Terminal(expression.value);
    case "reference": {
      if (expression.defined || expression.sourceFile) {
        return rr.NonTerminal(expression.name, {
          href: expression.defined
            ? `#${expression.name}`
            : `./${expression.sourceFile}-railroad.html#${expression.name}`,
          cls: expression.sourceFile ? "external" : undefined,
        });
      }
      return rr.NonTerminal(expression.name, {
        cls: "missing",
        title: "Undefined production",
      });
    }
  }
}

/**
 * Render an EBNF syntax tree as a Mermaid flowchart.
 * Sequence nodes form paths, choices fork and rejoin, optional nodes add a
 * bypass edge, and repetitions add a loop with an exit edge.
 * @param {EbnfNode} expression - Parsed production expression.
 * @returns {string} Mermaid flowchart source.
 */
function toMermaidFlowchart(expression) {
  const nodes = ["startNode([Start])", "endNode([End])"];
  const edges = [];
  const classes = new Map([
    ["endpoint", ["startNode", "endNode"]],
    ["terminal", []],
    ["pseudo", []],
    ["production", []],
    ["external", []],
    ["missing", []],
    ["junction", []],
  ]);
  let nextId = 0;

  /**
   * Add a hidden junction node for connecting nested paths.
   * @returns {string} Unique Mermaid node identifier.
   */
  function junction() {
    const id = `junction${nextId++}`;
    nodes.push(`${id}((+))`);
    classes.get("junction").push(id);
    return id;
  }

  /**
   * Connect an expression between two existing Mermaid nodes.
   * @param {EbnfNode} current - Expression to render.
   * @param {string} from - Entry node identifier.
   * @param {string} to - Exit node identifier.
   */
  function connect(current, from, to) {
    switch (current.kind) {
      case "empty":
        edges.push(`${from} --> ${to}`);
        return;
      case "sequence": {
        if (current.items.length === 0) {
          edges.push(`${from} --> ${to}`);
          return;
        }
        let previous = from;
        current.items.forEach((item, index) => {
          const next =
            index === current.items.length - 1 ? to : junction();
          connect(item, previous, next);
          previous = next;
        });
        return;
      }
      case "choice":
        for (const item of current.items) connect(item, from, to);
        return;
      case "optional":
        edges.push(`${from} -->|skip| ${to}`);
        connect(current.child, from, to);
        return;
      case "repeat": {
        edges.push(`${from} -->|zero| ${to}`);
        const repeatStart = junction();
        const repeatEnd = junction();
        edges.push(`${from} --> ${repeatStart}`);
        connect(current.child, repeatStart, repeatEnd);
        edges.push(`${repeatEnd} -->|repeat| ${repeatStart}`);
        edges.push(`${repeatEnd} --> ${to}`);
        return;
      }
      case "counted": {
        let previous = from;
        for (let index = 0; index < current.count; index += 1) {
          const next =
            index === current.count - 1 ? to : junction();
          connect(current.child, previous, next);
          previous = next;
        }
        return;
      }
      case "group":
        connect(current.child, from, to);
        return;
      case "terminal":
      case "pseudo":
      case "reference": {
        const id = `node${nextId++}`;
        const label =
          current.kind === "reference" ? current.name : current.value;
        const safeLabel = label.replaceAll('"', "#quot;");
        if (current.kind === "terminal") {
          nodes.push(`${id}(["${safeLabel}"])`);
          classes.get("terminal").push(id);
        } else if (current.kind === "pseudo") {
          nodes.push(`${id}["${safeLabel}"]`);
          classes.get("pseudo").push(id);
        } else if (current.sourceFile) {
          nodes.push(`${id}["${safeLabel}"]`);
          classes.get("external").push(id);
        } else {
          nodes.push(`${id}["${safeLabel}"]`);
          classes.get(current.defined ? "production" : "missing").push(id);
        }
        edges.push(`${from} --> ${id}`);
        edges.push(`${id} --> ${to}`);
      }
    }
  }

  connect(expression, "startNode", "endNode");
  const lines = [
    "flowchart LR",
    ...nodes,
    ...edges,
    "classDef endpoint fill:#ffffff,stroke:#34495e;",
    "classDef terminal fill:#d7edff,stroke:#145a8d;",
    "classDef pseudo fill:#f5e8ff,stroke:#674ea7;",
    "classDef production fill:#e4f2dc,stroke:#3a6e2b;",
    "classDef external fill:#eef0ff,stroke:#5264a8;",
    "classDef missing fill:#fff0d3,stroke:#9b4600,stroke-dasharray:5 3;",
    "classDef junction fill:transparent,stroke:transparent,color:transparent;",
  ];
  for (const [className, ids] of classes) {
    if (ids.length > 0) lines.push(`class ${ids.join(",")} ${className};`);
  }
  return lines.join("\n");
}

/**
 * Collect names of locally or externally resolved productions referenced by
 * an EBNF syntax tree.
 * @param {EbnfNode} expression Parsed EBNF expression.
 * @param {Set<string>} references Accumulator for referenced names.
 * @returns {void}
 */
function collectReferences(expression, references) {
  if (expression.kind === "reference") {
    if (expression.defined || expression.sourceFile) {
      references.add(expression.name);
    }
    return;
  }
  if (expression.items) {
    for (const item of expression.items) {
      collectReferences(item, references);
    }
  }
  if (expression.child) {
    collectReferences(expression.child, references);
  }
}

/**
 * Collect cross-file production references and their defining EBNF source.
 * @param {EbnfNode} expression Parsed EBNF expression.
 * @returns {{name: string, sourceFile: string}[]} External references.
 */
function collectReferenceDetails(expression) {
  const references = [];
  if (expression.kind === "reference") {
    if (expression.sourceFile) {
      references.push({
        name: expression.name,
        sourceFile: expression.sourceFile,
      });
    }
    return references;
  }
  if (expression.items) {
    for (const item of expression.items) {
      references.push(...collectReferenceDetails(item));
    }
  }
  if (expression.child) {
    references.push(...collectReferenceDetails(expression.child));
  }
  return references;
}

/**
 * Generate HTML and Mermaid railroad references for each design-research EBNF.
 * @returns {Promise<void>}
 * @throws {SyntaxError} If a source contains unsupported or malformed EBNF.
 * @throws {Error} If reading or writing a source or reference fails.
 */
async function main() {
  const files = (await readdir(designResearchUrl))
    .filter((file) => file.endsWith(".ebnf"))
    .sort();
  if (files.length === 0) {
    throw new Error("No .ebnf files found in docs/design-research");
  }

  const documents = await Promise.all(
    files.map(async (file) => {
      const sourceName = file.slice(0, -".ebnf".length);
      return {
        sourceName,
        ...(await readProductions(
          new URL(file, designResearchUrl),
          sourceName,
        )),
      };
    }),
  );
  const productionLocations = new Map();
  for (const { sourceName, productions } of documents) {
    for (const name of productions.keys()) {
      const locations = productionLocations.get(name) ?? [];
      locations.push(sourceName);
      productionLocations.set(name, locations);
    }
  }
  const externalSources = new Map(
    [...productionLocations]
      .filter(([, locations]) => locations.length === 1)
      .map(([name, [sourceName]]) => [name, sourceName]),
  );

  const incomingReferences = new Set();
  for (const { sourceName, productions } of documents) {
    const names = new Set(productions.keys());
    for (const { rhs } of productions.values()) {
      const parsed = parseExpression(rhs, names, externalSources);
      collectReferences(parsed.expression, incomingReferences);
    }
  }

  for (const { sourceName, productions, trailing } of documents) {
    const outputUrl = new URL(
      `${sourceName}-railroad.html`,
      designResearchUrl,
    );
    const markdownOutputUrl = new URL(
      `${sourceName}-railroad.md`,
      designResearchUrl,
    );
    const names = new Set(productions.keys());
    const rootNames = new Set(
      [...productions.keys()].filter((name) => !incomingReferences.has(name)),
    );
    if (rootNames.size === 0) {
      rootNames.add(productions.keys().next().value);
    }
    const firstProductionName = productions.keys().next().value;
    const allUnresolved = new Set();
    const allExternal = new Map();
    const sections = [];
    const markdownSections = [];

    // Notes above the first production introduce the whole file.
    const fileNotes = productions.get(firstProductionName).notes;

    for (const [name, { rhs, comments, notes }] of productions) {
      if (!rootNames.has(name) && notes.length > 0) {
        sections.push(`<div class="note">${toHtmlComments(notes)}</div>`);
        markdownSections.push(...toMarkdownComments(notes));
      }
      const parsed = parseExpression(rhs, names, externalSources);
      for (const reference of parsed.unresolved) allUnresolved.add(reference);
      for (const reference of collectReferenceDetails(parsed.expression)) {
        allExternal.set(reference.name, reference.sourceFile);
      }
      const diagram = rr.Diagram(toRailroadComponent(parsed.expression));
      const svg = diagram.toString({
        ESCAPE_HTML: true,
      });
      sections.push(
        `<section id="${name}"><h2>${name}</h2>` +
          `<p class="source">${sourceName}.ebnf</p>` +
          toHtmlComments(comments) +
          `<div class="diagram" role="img" aria-label="${name} railroad diagram">${svg}</div></section>`,
      );
      markdownSections.push(
        [
          `## ${name}`,
          `[Source production](./${sourceName}.ebnf)`,
          ...toMarkdownComments(comments),
          `\`\`\`mermaid\n${toMermaidFlowchart(parsed.expression)}\n\`\`\``,
        ].join("\n\n"),
      );
    }
    if (trailing.length > 0) {
      sections.push(`<div class="note">${toHtmlComments(trailing)}</div>`);
      markdownSections.push(...toMarkdownComments(trailing));
    }

    const index = [...productions.keys()]
      .sort((left, right) => left.localeCompare(right))
      .map(
        (name) =>
          `<li><a href="#${name}">${name}</a>${
            rootNames.has(name)
              ? ' <span class="root-label">root</span>'
              : ""
          }</li>`,
      )
      .join("\n");

    const unresolved = [...allUnresolved].sort((left, right) =>
      left.localeCompare(right),
    );
    const unresolvedList =
      unresolved.length === 0
        ? ""
        : `<p class="missing-list"><strong>Undefined references:</strong> ${unresolved
            .map((name) => `<code>${name}</code>`)
            .join(", ")}</p>`;
    const external = [...allExternal.entries()].sort(([left], [right]) =>
      left.localeCompare(right),
    );
    const externalList =
      external.length === 0
        ? ""
        : `<p class="external-list"><strong>External references:</strong> ${external
            .map(
              ([name, sourceFile]) =>
                `<code><a href="./${sourceFile}-railroad.html#${name}">${name}</a> (${sourceFile}.ebnf)</code>`,
            )
            .join(", ")}</p>`;

    const markdownIndex = [...productions.keys()]
      .sort((left, right) => left.localeCompare(right))
      .map(
        (name) =>
          `- [\`${name}\`](#${name})${rootNames.has(name) ? " (root)" : ""}`,
      )
      .join("\n");
    const markdownUnresolved =
      unresolved.length === 0
        ? "No undefined references."
        : `Undefined references: ${unresolved.map((name) => `\`${name}\``).join(", ")}.`;
    const markdownExternal =
      external.length === 0
        ? "No external references."
        : `External references: ${external
            .map(
              ([name, sourceFile]) =>
                `[\`${name}\`](./${sourceFile}-railroad.md#${name}) (${sourceFile}.ebnf)`,
            )
            .join(", ")}.`;
    const markdownDescription =
      sourceName === "Grammar"
        ? `Incomplete next-language grammar from [Grammar.ebnf](./Grammar.ebnf), alongside the [HTML railroad reference](./Grammar-railroad.html). These diagrams preserve the source's approved/tentative status: unresolved expressions, semantic requirements, and external lexer/parser references remain explicitly incomplete.`
        : `Generated from [${sourceName}.ebnf](./${sourceName}.ebnf), alongside the [HTML railroad reference](./${sourceName}-railroad.html). Each named source production has a diagram; references defined by another EBNF file link to its railroad reference.`;

    const markdown = `# ${sourceName} EBNF Mermaid diagrams

${markdownDescription}

## Legend

- Blue rounded nodes are literal terminals.
- Purple nodes are pseudo-terminals.
- Green nodes reference productions defined in this EBNF file.
- Blue-violet nodes reference productions defined in another EBNF file.
- Dashed amber nodes are undefined references.
- \`root\` in the index marks a production not referenced by another production.
- Optional paths show a \`skip\` bypass; repetition loops show \`zero\` and
  \`repeat\` edges to represent zero or more occurrences.
- \`Start\` and \`End\` mark each production's entry and exit.

${markdownUnresolved}

${markdownExternal}

${toMarkdownComments(fileNotes).join("\n\n")}

## Production index (${productions.size})

${markdownIndex}

${markdownSections.join("\n\n")}
`;

    const htmlDescription =
      sourceName === "Grammar"
        ? `Incomplete next-language grammar from <a href="Grammar.ebnf">Grammar.ebnf</a>. These diagrams preserve the approved/tentative status of the source: unresolved expressions, semantic requirements and external lexer/parser references remain explicitly incomplete.`
        : `Generated from <a href="${sourceName}.ebnf">${sourceName}.ebnf</a>. Select a defined production to jump to it.`;
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${sourceName} EBNF railroad diagrams</title>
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
.external-key { background: #eef0ff; border-color: #5264a8; }
.missing-key { background: #fff0d3; border: 2px dashed #9b4600; }
.missing-list { padding: 12px 16px; border-left: 4px solid #9b4600; background: #fff6e6; line-height: 1.8; }
.external-list { padding: 12px 16px; border-left: 4px solid #5264a8; background: #f0f2ff; line-height: 1.8; }
details { margin: 20px 0; }
summary { cursor: pointer; font-weight: 650; }
nav ul { columns: 3 240px; list-style: none; padding: 0; }
nav li { margin: 4px 0; break-inside: avoid; }
section { scroll-margin-top: 16px; border-top: 1px solid #d5dee7; padding: 18px 0 24px; }
section h2 { margin: 0; font-size: 1.2rem; overflow-wrap: anywhere; }
.source { margin: 4px 0 10px; color: #536779; font-size: .85rem; }
.root-label { font: 600 .75rem system-ui; color: #5a3a00; background: #ffe2a2; border-radius: 12px; padding: 3px 8px; vertical-align: middle; }
.diagram { overflow-x: auto; }
.comment { max-width: 960px; margin: 6px 0 10px; white-space: pre-wrap; color: #425569; }
.note { border-top: 1px solid #d5dee7; padding: 8px 0; }
svg.railroad-diagram { display: block; max-width: none; height: auto; background: white; }
svg.railroad-diagram path { stroke: #34495e; stroke-width: 2; fill: none; }
svg.railroad-diagram text { font: bold 14px monospace; text-anchor: middle; white-space: pre; fill: #172433; }
svg.railroad-diagram rect { stroke-width: 2; }
svg.railroad-diagram g.group rect { fill: lightgray; stroke: darkgray; }
svg.railroad-diagram g.terminal rect { fill: #d7edff; stroke: #145a8d; }
svg.railroad-diagram g.non-terminal rect { fill: #e4f2dc; stroke: #3a6e2b; }
svg.railroad-diagram g.non-terminal.external rect { fill: #eef0ff; stroke: #5264a8; }
svg.railroad-diagram g.non-terminal.missing rect { fill: #fff0d3; stroke: #9b4600; stroke-dasharray: 5 3; }
svg.railroad-diagram a:hover text { text-decoration: underline; }
</style>
</head>
<body><main>
<h1>${sourceName} EBNF railroad diagrams</h1>
<p class="intro">${htmlDescription}</p>
<div class="legend" aria-label="Diagram legend">
<span><span class="key terminal-key"></span>Terminal or pseudo-terminal</span>
<span><span class="key production-key"></span>Defined production</span>
<span><span class="key external-key"></span>External production</span>
<span><span class="key missing-key"></span>Undefined production</span>
</div>
${unresolvedList}
${externalList}
${toHtmlComments(fileNotes)}
<details open><summary>Production index (${productions.size})</summary><nav aria-label="Production index"><ul>
${index}
</ul></nav></details>
${sections.join("\n")}
</main></body>
</html>
`;

    await writeFile(outputUrl, html, "utf8");
    await writeFile(markdownOutputUrl, markdown, "utf8");
    console.log(
      `Wrote ${outputUrl.pathname} and ${markdownOutputUrl.pathname}: ${productions.size} productions`,
    );
  }
}

await main();
