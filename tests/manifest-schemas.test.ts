import { readFileSync } from "node:fs";
import { Ajv2020 } from "ajv/dist/2020.js";
import { describe, expect, it } from "vitest";

const readSchema = (name: string): object =>
  JSON.parse(
    readFileSync(
      new URL(`../schemas/${name}.schema.json`, import.meta.url),
      "utf8",
    ),
  ) as object;

const ajv = new Ajv2020({ strict: true, allErrors: true });
ajv.addSchema(readSchema("manifest-common"), "manifest-common.schema.json");
const root = ajv.compile(readSchema("rootpackage"));
const sub = ajv.compile(readSchema("subpackage"));

const base = {
  canonicalUrl: ".",
  version: "1.2.3",
  subpackages: [],
  imports: {},
  exportFile: "exports.nl",
};
const leaf = { subpackages: [], exportFile: "exports.nl" };

describe("manifest structural schemas", () => {
  it("DEC-094/097/099: accepts illustrative root and subpackage manifests", () => {
    expect(
      root({
        ...base,
        canonicalUrl: "https://example.org/demo/",
        subpackages: ["text"],
        imports: { graphics: "file:///opt/graphics" },
      }),
    ).toBe(true);
    expect(sub({ ...leaf, version: "0.4.0", subpackages: ["format"] })).toBe(
      true,
    );
    expect(sub(leaf)).toBe(true);
    expect(
      root({
        ...base,
        imports: {
          reg: "nlimport://registry/name?version=1",
          local: "FILE:///tmp/pkg",
        },
      }),
    ).toBe(true);
  });

  it("DEC-094/097/099: requires root fields and forbids root-only subpackage fields", () => {
    for (const key of Object.keys(base)) {
      const { [key as keyof typeof base]: omitted, ...missing } = base;
      expect(omitted).toBeDefined();
      expect(root(missing), key).toBe(false);
    }
    for (const key of Object.keys(leaf)) {
      const { [key as keyof typeof leaf]: omitted, ...missing } = leaf;
      expect(omitted).toBeDefined();
      expect(sub(missing), key).toBe(false);
    }
    expect(sub({ ...leaf, canonicalUrl: "." })).toBe(false);
    expect(sub({ ...leaf, imports: {} })).toBe(false);
    expect(root({ ...base, surprise: true })).toBe(false);
    expect(sub({ ...leaf, surprise: true })).toBe(false);
    expect(root([])).toBe(false);
    expect(sub(null)).toBe(false);
  });

  it("DEC-094/097: checks types and sound scheme prefixes without guessing URI forms", () => {
    for (const value of ["", "relative/path", "1abc:stuff"])
      expect(root({ ...base, canonicalUrl: value }), value).toBe(false);
    for (const value of [".", "file:///tmp/x", "X+foo.bar-1:opaque"])
      expect(root({ ...base, canonicalUrl: value }), value).toBe(true);
    for (const value of [
      "path/to/pkg",
      "https://example.org",
      "xfile:foo",
      "file",
      1,
    ])
      expect(root({ ...base, imports: { x: value } }), String(value)).toBe(
        false,
      );
    for (const value of ["file:", "nlimport:opaque", "NlImPoRt:whatever"])
      expect(root({ ...base, imports: { x: value } }), value).toBe(true);
    expect(root({ ...base, imports: [] })).toBe(false);
    expect(root({ ...base, subpackages: [1] })).toBe(false);
    expect(root({ ...base, subpackages: [""] })).toBe(false);
    expect(root({ ...base, exportFile: "" })).toBe(false);
    expect(sub({ ...leaf, exportFile: 7 })).toBe(false);
  });

  it("DEC-099: enforces complete SemVer 2.0.0 without numerical size limits", () => {
    const valid = [
      "0.0.0",
      "1.2.3-alpha.1+build.01",
      "999999999999999999999.0.1",
      "1.0.0-0",
      "1.0.0-01a",
      "1.0.0--",
      "1.0.0+x-y.z",
    ];
    const invalid = [
      "1.2",
      "v1.2.3",
      "01.2.3",
      "1.02.3",
      "1.2.03",
      "1.2.3-01",
      "1.2.3-a.01",
      "1.2.3-",
      "1.2.3+",
      "1.2.3-a..b",
      "1.2.3+abc..d",
      "1.2.3\n",
      "1.2.3-ä",
      "^1.2.3",
      1,
      null,
    ];
    for (const version of valid) {
      expect(root({ ...base, version }), version).toBe(true);
      expect(sub({ ...leaf, version }), version).toBe(true);
    }
    for (const version of invalid) {
      expect(root({ ...base, version }), String(version)).toBe(false);
      expect(sub({ ...leaf, version }), String(version)).toBe(false);
    }
  });

  it("DEC-100/101: accepts metadata shapes, empty arrays and duplicates", () => {
    const metadata = {
      description: " ",
      keywords: ["one", "one"],
      author: {
        name: "Ada",
        email: "a@example.org",
        url: "mailto:a@example.org",
      },
      contributors: [],
      maintainers: [{ name: "Ada" }, { name: "Ada" }],
      copyright: "2026",
      license: "MIT OR Apache-2.0",
      homepage: "https://example.org/#intro",
      bugs: { email: "x@example.org" },
      repository: {
        type: "git",
        url: "ssh://example.org/repo",
        directory: "../not-yet-specified",
      },
      funding: [
        { url: "https://example.org", type: "individual" },
        { url: "https://example.org" },
      ],
    };
    expect(root({ ...base, ...metadata })).toBe(true);
    expect(
      sub({
        ...leaf,
        ...metadata,
        license: "SEE LICENSE IN LICENSE.txt",
        keywords: [],
        funding: [],
      }),
    ).toBe(true);
  });

  it("DEC-100/101: rejects invalid metadata structure and shorthand", () => {
    const invalid = [
      { description: "" },
      { copyright: null },
      { keywords: [""] },
      { keywords: "word" },
      { author: "Ada" },
      { author: {} },
      { author: { name: "" } },
      { author: { name: "A", extra: true } },
      { contributors: [{}] },
      { maintainers: [null] },
      { bugs: {} },
      { bugs: "url" },
      { bugs: { email: 3 } },
      { bugs: { url: "https://x", other: 1 } },
      { repository: { type: "git" } },
      { repository: { type: "", url: "https://x" } },
      { repository: { type: "git", url: "https://x", directory: "" } },
      { repository: { type: "git", url: "https://x", extra: true } },
      { funding: { url: "https://x" } },
      { funding: [{}] },
      { funding: [{ url: "https://x", type: "" }] },
      { funding: [{ url: "https://x", extra: true }] },
      { homepage: 1 },
      { homepage: "/relative" },
      { author: { name: "A", email: "" } },
      { license: 1 },
      { license: "" },
    ];
    for (const item of invalid) {
      expect(root({ ...base, ...item }), JSON.stringify(item)).toBe(false);
      expect(sub({ ...leaf, ...item }), JSON.stringify(item)).toBe(false);
    }
  });

  it("DEC-094/097/101: leaves unresolved or supplemental validation to a separate layer", () => {
    expect(
      root({
        ...base,
        canonicalUrl: "https:invalid space",
        imports: { notAnIdentifier: "nlimport:unresolved form" },
        subpackages: ["text", "Text"],
        exportFile: "../outside?not-a-path",
        homepage: "https:bad percent%zz",
        author: { name: "A", email: "not-an-address" },
        license: "LicenseRef-not-allowed",
      }),
    ).toBe(true);
    expect(sub({ ...leaf, license: "SEE LICENSE IN ../LICENSE" })).toBe(true);
  });
});
