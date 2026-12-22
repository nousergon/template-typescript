# template-typescript

The starting point for a new TypeScript repository: strict types, one check command, one CI job.

## Start a repository from it

```
gh repo create nousergon/NAME --public --template nousergon/template-typescript --description "What it does"
```
Then put its name in `package.json` and run `npm install`, and replace this file, `ARCHITECTURE.md`, `src/main.ts` and its test.

## Use

Needs Node 26. Node runs the TypeScript files as they are, so there is no build step.

| Command         | What it does                                             |
| --------------- | -------------------------------------------------------- |
| `npm ci`        | Install the locked packages                              |
| `npm start`     | Run the program                                          |
| `npm run check` | Format, lint, types and tests. CI runs the same command. |
| `npm run fix`   | Fix format and simple lint findings                      |

## What is not here

- The security policy, contributing guide and pull request template come from [nousergon/.github](https://github.com/nousergon/.github).
- Release and deployment files are added when a program needs them.
