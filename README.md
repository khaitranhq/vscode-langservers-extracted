# vscode-langservers-extracted

HTML/CSS/JSON/ESLint language servers extracted from [vscode](https://github.com/Microsoft/vscode).

# Why?

- Microsoft provided awesome Language Servers for the community but it didn't update for a long time.
- Currently, the latest css-language-server is improved a bit than `vscode-css-langserver-bin`.

# Usage

You can install this via `npm i -g vscode-langservers-extracted`.

OR

in the aur via `yay -S vscode-langservers-extracted`

After that, you get the following commands.

Ready

- `vscode-html-language-server`
- `vscode-css-language-server`
- `vscode-json-language-server`
- `vscode-eslint-language-server`

Not yet

- `vscode-markdown-language-server`
- `vscode-anycode-language-server`

# Build

### Requirements

Install Node.js 18 or later and pnpm. Building the language servers also requires Git.

### Commands

```bash
pnpm install
pnpm run update
node ./script/depcheck.js
# pnpm run release
```

### Single-file Node.js executables

After building `lib/` with `pnpm run update`, run:

```bash
pnpm run build:single-file
```

This creates one executable JavaScript file per command in `dist/`. Copy a file
to a machine with Node.js 18 or later and run it with `--stdio` (or your
language client's preferred transport). These files are **not native binaries**.
The build bundles statically imported JavaScript; servers that load other files
or optional modules dynamically may still need those files at runtime.

# LICENSE

This package licensed under the MIT.

See the [LICENSE](./LICENSE)

# THIRD-PARTY LICENSE

- https://github.com/Microsoft/vscode
  - https://github.com/microsoft/vscode/blob/main/LICENSE.txt
- https://github.com/Microsoft/vscode-eslint
  - https://github.com/microsoft/vscode-eslint/blob/master/License.txt
- https://github.com/Microsoft/vscode-anycode
  - https://github.com/microsoft/vscode-anycode/blob/master/LICENSE
