# commit-msg-lint

lint commit messages against a convention.

## usage

as a git hook:

    ln -s ../../node_modules/.bin/commit-msg-lint .git/hooks/commit-msg

or standalone:

    commit-msg-lint .git/COMMIT_EDITMSG

## rules

- `type: subject` format
- types: feat, fix, chore, docs, refactor, test
- subject max 72 chars
