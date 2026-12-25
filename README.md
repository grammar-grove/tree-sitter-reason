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

- cppo's `#if`, `#elif`, `#else` and `#endif` lines are kept as `preprocessor_directive` nodes and every branch is
  parsed. A file whose branches are only fragments of an expression gives errors, because the grammar does not run the
  preprocessor.
- Invalid input is not always rejected. Reason ends statements with `;`; a missing one is tolerated at a line break
  and before `let`.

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
