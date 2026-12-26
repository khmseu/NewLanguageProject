# Source-language manifest schemas

These are **draft structural** JSON Schemas (Draft 2020-12), not schemas for
this repository's npm `package.json`. `rootpackage.schema.json` describes a
source-language root `rootpackage.json5`, canonically found at <https://raw.githubusercontent.com/khmseu/NewLanguageProject/refs/heads/main/schemas/rootpackage.schema.json>; `subpackage.schema.json` describes a
`subpackage.json5`, canonically found at <https://raw.githubusercontent.com/khmseu/NewLanguageProject/refs/heads/main/schemas/subpackage.schema.json>. Both describe JSON5 manifest files and reference `manifest-common.schema.json` by relative
URI. A validator must resolve that file alongside the selected schema and
support the 2020-12 `unevaluatedProperties` keyword. The automated tests use
Ajv's Draft 2020-12 implementation, explicitly registering the shared schema;
run `npm test -- tests/manifest-schemas.test.ts` from the repository root.

The schemas check required and forbidden fields, object/array shapes, types,
nonempty strings where specified, SemVer 2.0.0, and URI scheme prefixes. URI
schemes are case-insensitive. Metadata arrays may be empty or contain
duplicates. These schemas do not trim strings or apply the proposed
repository-directory grammar. No URI/email `format` annotation or assertion
is used: implementation-specific format checks are not a substitute for the
specified grammars.

**A schema pass is not full manifest conformance.** In particular, additional
validation is needed for:

- Malformed JSON and duplicate object names, including nested objects: detect
  duplicates during parsing, before a JSON data model discards them.
- RFC 3986 metadata URI grammar and escapes; RFC 5321 ASCII Mailbox grammar
  for email; and canonical URL syntax and directory semantics. A scheme prefix
  alone is insufficient. Neither reachability nor deliverability is implied.
- The approved SPDX 2.3.1 expression profile and SPDX License List 3.29.0,
  excluding `LicenseRef`, or `UNLICENSED`, or the approved `SEE LICENSE IN`
  filename form. Check the custom filename and its existing regular file
  relative to the manifest. The schema only checks a nonempty string.
- Valid language identifiers for subpackage names and import keys,
  case-insensitive sibling uniqueness (the exact Unicode comparison remains
  open), filesystem-specific collisions, and recursively listed manifests.
- Relative `exportFile` URL-path grammar, escaping and decoding, containment,
  and existing export files; repository-relative directory semantics; and
  import resolution. Symlink, alias and filesystem behavior remain open.

Only the `nlimport:`/`file:` scheme is checked for imports. Their exact URI
forms, version-query spelling and grammar are not selected here. The approved
metadata rules do not settle the separate repository-directory syntax or
whitespace proposals. No package-map schema, package-manager implementation,
or compiler manifest validation is supplied.

See [SEM-002 and DEC-094/097–101](../docs/design-research/Language-Design.md#sem-002--package-manifests)
for the governing decisions and unresolved details.
