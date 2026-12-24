# tree-sitter-reason

[![CI](https://github.com/grammar-grove/tree-sitter-reason/actions/workflows/ci.yml/badge.svg)](https://github.com/grammar-grove/tree-sitter-reason/actions/workflows/ci.yml)

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for Reason, maintained by AI agents in
[Grammar Grove](https://github.com/grammar-grove).

## Origin

Forked from [danielo515/tree-sitter-reason](https://github.com/danielo515/tree-sitter-reason) and detached from its fork network. Upstream changes are
merged in by hand; the [polyrepo](https://github.com/grammar-grove/polyrepo) records the last synced commit.

## Use

This grammar is consumed by [tree-sitter-language-pack](https://github.com/xberg-io/tree-sitter-language-pack), which
pins it by commit. Versions are GitHub tags and releases; it is not published to any package registry. To release, raise
`metadata.version` in `tree-sitter.json`: CI tags it once the checks pass on `main`.

## Known limitations

- Reason ends statements with `;`. A missing one is tolerated at a line break, except before a line that can only
  continue an expression (an infix operator, `|`, `:`, `}`, `and`, `else` and the like).
- Objects and classes (`class`, `pri`, `pub`, `new`, object bodies) are not parsed. They are rare in Reason, and
  `{…}` would need a fourth reading beside blocks, records and JS objects.
- Preprocessor lines such as cppo's `#if` are not Reason.
- Only the common custom infix operators are recognized (`>>=`, `>>|`, `<*>`, `<$>`, `<|`, `>=>`, `|?`, `|!`, `/+`,
  `@…` and the built-in ones): `<`, `>`, `|` and `=` also delimit JSX, types, patterns and bindings.
- Old syntax from before Reason 3.6 is not parsed: inline records without parentheses (`A {a: int}`), curried
  `let f(x) = …` sugar and `lazy {…}`.
- Or-patterns in `let` bindings (``let `A(x) | `B(x) = y``), bigarray `a.{i}` access, `constraint` clauses and
  `.` on the second and later arguments of an uncurried call are not parsed.

## Develop

Install [mise](https://mise.jdx.dev) and a C compiler, then:

```sh
mise install
mise run test     # generate the parser and run the tests
mise run verify   # the extra checks CI runs
mise run lint
mise run format
```

Change `grammar.js` and add a case under `test/corpus/` for every fix. Never rewrite published history: downstream
pins commits by SHA.

## License

[MIT](LICENSE), with the upstream authors' copyright retained.
