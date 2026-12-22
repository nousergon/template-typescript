# template-typescript

The starting point for a new TypeScript repository: strict types, one check command, one CI job.

## Start a repository from it

Set the name and the description in the first line. It copies these files, turns on squash merges and branch clean-up, and requires the `check` job before a merge.

```
( set -eu; N=NAME; D='What it does'; gh repo create "nousergon/$N" --public --template nousergon/template-typescript --description "$D"; gh api --silent -X PATCH "repos/nousergon/$N" -F delete_branch_on_merge=true -F allow_auto_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false; echo '{"name":"checks","target":"branch","enforcement":"active","conditions":{"ref_name":{"include":["~DEFAULT_BRANCH"],"exclude":[]}},"rules":[{"type":"deletion"},{"type":"non_fast_forward"},{"type":"required_status_checks","parameters":{"strict_required_status_checks_policy":false,"required_status_checks":[{"context":"check","integration_id":15368}]}}]}' | gh api --silent "repos/nousergon/$N/rulesets" --input -; echo "$N is ready" )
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
